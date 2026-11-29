---
title: "An outbox for events that earn it"
description: "How I keep a plan change from getting lost in Legnaris: a transactional outbox, a relay with leases and retries, and why almost no other event goes through it."
date: 2026-11-29
type: project
tags: [backend, architecture, testing]
draft: false
---

Imagine someone has just subscribed to a plan. The system writes the new plan to the database and, on the next line, is about to publish `plan.changed` to tell the rest of the world. Between one and the other, the process dies.

The scenario is hypothetical, but the gap is real. The database says the plan changed. Whoever depended on the event never finds out. And there is nothing left to retry, because the intention to publish only existed in the memory of the process that died.

That is the *dual write*: two writes to different systems, with no transaction covering both.

In [Legnaris](https://legnaris.paulovalleriote.io/), my character sheet project, I solved it with a transactional outbox. But only for the events that cannot be lost.

## Why the obvious fixes fall short

**Reversing the order.** Publishing first and saving later swaps one problem for another. If the database fails, you have announced a change that never happened.

**Retrying the `publish`.** An in-memory retry helps when the broker blinks. It does not help when the one who would retry is the process that died.

**Putting the `publish` inside the transaction.** The broker does not take part in the database transaction. If the commit fails after sending, the message is already gone. And the transaction stays open waiting on the network.

What is missing is the intention to publish being stored in the same place, and at the same moment, as the change.

## The event goes in the same transaction

The outbox idea is simple: instead of publishing, you write the event to a table (in my case, the `event_outbox` collection) inside the same transaction that changes the entity. Either both writes happen, or neither does.

In Legnaris, the billing consumer reads the subscription from Stripe and only then opens the transaction ([`consumer.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/internal/billing/consumer.go)). A trimmed excerpt:

```go
return c.deps.Tx.WithTransaction(ctx, func(txCtx context.Context) error {
    written, _, err := c.writeSnapshot(txCtx, ev.UserID, snap, readAt, now)
    if err != nil {
        return err
    }
    if !written {
        return c.deps.Ledger.MarkEventProcessed(txCtx, ev.ID, ReasonIgnored, now)
    }
    return c.deps.Ledger.MarkEventProcessed(txCtx, ev.ID, "", now)
})
```

Inside it, `writeSnapshot` updates the subscription and recomputes the plan. If the plan changed, the event is written with that same context, shown here with shortened error handling:

```go
version, err := c.deps.Ledger.SetPlan(ctx, userID, derived)
if err != nil {
    return false, err
}
entry, err := outbox.NewEntry(events.Event{
    Type:             PlanChangedEvent,
    AggregateType:    userAggregate,
    AggregateID:      userID,
    AggregateVersion: version,
    Data:             map[string]string{"from": current, "to": derived},
}, now)
if err != nil {
    return false, err
}
if err := c.deps.Outbox.Insert(ctx, entry); err != nil {
    return false, err
}
```

Notice what is missing: there is no call to RabbitMQ. The request to Stripe also stays outside the transaction. Inside it there is only the database.

A detail for MongoDB users: a transaction spanning more than one document requires a replica set, so Legnaris runs one, even with a single node.

## The relay publishes later

Writing the event delivers nothing. A separate process does that, the relay, which looks for pending rows every 30 seconds.

![The billing consumer writes the plan and the event in the same MongoDB transaction. Later, the relay claims the pending row, publishes to RabbitMQ, waits for the broker confirmation and only then marks the row as published](../../../assets/posts/outbox-flow.en.svg)

Since there can be more than one relay replica, each row is claimed with a *lease*: a `findOneAndUpdate` records who took it (`locked_by`) and until when (`locked_until`, five minutes). This is the filter ([`repository.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/internal/events/outbox/repository.go)):

```go
func claimFilter(now time.Time) bson.D {
    return bson.D{
        {Key: fieldStatus, Value: StatusPending},
        {Key: fieldNextAttemptAt, Value: bson.D{{Key: operandLTE, Value: now}}},
        {Key: operandOr, Value: bson.A{
            bson.D{{Key: fieldLockedUntil, Value: nil}},
            bson.D{{Key: fieldLockedUntil, Value: bson.D{{Key: operandLTE, Value: now}}}},
        }},
    }
}
```

In plain words: pending, due for an attempt and unowned, or owned by someone whose deadline has passed. If a relay dies holding a row, the row returns to the queue on its own. The price is that it stays invisible until the lease expires.

Publishing is not enough either. The relay waits for the broker's *publisher confirm* and only then marks the row as `published`. Published rows are later removed by a TTL index, after seven days by default.

## When the broker goes down

Each outbox event gets three attempts. After the first failure, the relay waits 5 minutes. After the second, 30. If the third one fails, the row becomes `dead`. The policy fits in a few lines ([`main.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/cmd/relay/main.go)):

```go
const eventOutboxAttemptCap = 3

func eventOutboxRetryDelay(attempt int) time.Duration {
    if attempt <= 1 {
        return 5 * time.Minute
    }
    return 30 * time.Minute
}
```

The first version did not work like this: it retried on the next pass, every 30 seconds, until the fifth failure. By my math, a broker outage of two to three minutes was enough to kill an event that existed precisely so it would not be lost. I found out while reviewing the code to write this post, and [fixed it before publishing](https://github.com/paulo-valleriote/legnaris/pull/332).

The new policy covers about 35 minutes of downtime. The trade-off is that a momentary failure also waits 5 minutes.

`dead` does not mean lost: the row stays in the database, and the TTL does not remove it. But nothing retries it automatically, and there is no replay command yet. An alert reports that the queue failed, and someone has to look. An outbox does not remove the need for operations.

## The price

**Delivery is *at-least-once*.** If the relay dies after the confirmation and before marking the row, the event will be published again. That is why the envelope ID goes as the `MessageId`: whoever consumes it has to deduplicate by it.

**There is no ordering guarantee.** The envelope carries the entity version, so a consumer can decide what is stale.

**There are more moving parts.** One extra write, one extra process to run and monitor, and a collection that can pile up trouble if nobody looks.

In return, the guarantee is testable. The test below injects a failure right after the outbox insert and checks that both writes were undone ([`repository_test.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/internal/events/outbox/repository_test.go)):

```go
t.Run("Error: a crash after the outbox insert rolls back both writes", func(t *testing.T) {
    mdb, repo := newOutboxFixture(t)
    entryID := newUUIDString(t)

    crashing := db.NewTransactor(mdb.Client(), failAt(db.StepAfterOutboxInsert))
    err := writeEntityAndEntry(context.Background(), crashing, repo, mdb, entryID, newEntryFor(t, now))
    require.ErrorIs(t, err, db.ErrTransactionAborted)
    assert.Equal(t, int64(0), countDocs(t, mdb, entityCollection))
    assert.Equal(t, int64(0), countEntries(t, mdb))
})
```

The same file has an edge case worth a warning: an insert made with the outer context, instead of the transaction's, **does not join it**. The code compiles, the happy path works and the guarantee is not there.

## Who earns it

In Legnaris, only two events go through the outbox: `plan.changed` and `user.deleted`. The criterion is this: if whoever reacts to the event misses that fact, their state ends up wrong. Someone keeps a plan they do not have, or holds on to data from an account that no longer exists.

The others, such as `sheet.updated` or `campaign.created`, are *best-effort*. They go to an in-memory buffer and the request does not wait for RabbitMQ. If the broker is down or the buffer fills up, the event is dropped and a metric counts the drop. For usage analytics, an approximate number is fine.

Giving every event the same guarantee would mean paying for writes, storage and operations on facts nobody would miss. The question I ask first is not "how do I publish safely?", it is **"what breaks if this event disappears?"**

And in your system: can you tell which events cannot be lost?
