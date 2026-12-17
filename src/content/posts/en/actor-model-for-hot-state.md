---
title: "The actor model for hot state"
description: "From an account balance to virtual actors: how one actor per entity avoids race conditions, what changes with several nodes and which trade-offs come along."
date: 2026-12-17
type: note
tags: [backend, architecture]
draft: false
---

Think of a system with high-volume flows. To compute an account balance, the initial logic is usually: fetch the current balance from the database, add or subtract the operation's amount and save the new balance.

Details aside, it works. But how far does it scale?

## The problem: read, add, write

With two operations arriving at the same time for the same account, both can read the same balance before either one writes. The last to write wins, and the other disappears without a trace.

## One actor per entity

One possible solution is actors: each one tied to an entity and responsible for running that entity's operations. Here, the account that owns the balance.

Instead of fetching the balance from the database on every operation, the actor loads it at startup and keeps that state hot in memory. Each new operation goes into the *mailbox* and is processed in sequence. After updating its internal state, the actor persists it to the database.

![Without an actor, two requests read balance 100 and the last write (70) erases the addition of 10. With an actor, both enter account A's mailbox and are processed in sequence: the in-memory balance goes from 100 to 110 to 80, and only then is it persisted](../../../assets/posts/actor-mailbox.en.svg)

This avoids race conditions without needing a lock to protect the state, as long as there is a single instance.

## With several nodes, the problem comes back

That reasoning holds for a single node. With multiple nodes, each one can create its own actor for the same account. Now there are concurrent instances working on the same state, and the earlier problems return.

There are several ways to handle this. One is **optimistic concurrency control**: conditional writes to the database, with a `version` column telling whether the incoming operation is still valid. If another operation has already updated the state, the write fails and the operation has to be redone on top of the latest version.

![Nodes X and Y both read version 7. Node X writes version 8 and the database accepts. Node Y tries to write version 8 over version 7 and is rejected. It rereads version 8, redoes the operation and writes version 9. The operation carries a unique id, so none is applied twice](../../../assets/posts/actor-optimistic.en.svg)

For retries to be safe, **idempotency** comes in: a unique identifier per operation and some deduplication mechanism guarantee it is never applied more than once, even with several attempts.

## Virtual actors

To take the approach further, we can virtualize this behavior. With virtual actors, the actor's logical identity is separated from its physical location in the cluster.

It does not matter whether a request reaches node X or node Y: if it is for account A's actor, it has to be forwarded to the node responsible for it. If the actor does not exist, it can be created on demand.

![One request reaches node X and another reaches node Z, both for account A. The directory says account A lives on node Y, and both are forwarded there](../../../assets/posts/actor-virtual-routing.en.svg)

This brings a new set of concerns:

- mechanisms for discovering cluster members;
- management of where actors live;
- placement and coordination strategies when the cluster's membership changes.

Tools like Kubernetes and ZooKeeper can be part of this infrastructure, along with the logic for actor identity and location. Several libraries tackle these problems for the main languages on the market.

## The lifecycle of activations

Actors are created on demand, usually on the first message received, and removed from memory after a timeout. This cycle lets you work with millions of logical identities without keeping every instance in memory all the time.

![An inactive actor exists only as state in the database. The first message activates it and loads the state. While active, it processes the mailbox. Idle until the timeout, it passivates: it drains the mailbox, persists and frees the memory, going back to inactive](../../../assets/posts/actor-lifecycle.en.svg)

The cost is that three things must be guaranteed:

- pending messages are not lost during passivation (deactivation);
- the state can be recovered on a new activation;
- placement failures do not create concurrent instances for the same state.

## The price

This is just one approach to concurrent processing in distributed systems. Like the others, it has trade-offs that need to be weighed before adopting it.

One actor per entity serializes that entity's operations. When requests pile up on a few entities, it becomes a bottleneck. It is a problem similar to *hot partitions*, here called *hot keys* or *hot actors*.
