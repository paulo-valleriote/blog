---
title: "Observability is not logging everything"
description: "From a database client and intuition to logs, alerts, traces and percentiles: what to record, what to leave out and how to start practicing."
date: 2026-11-29
type: note
tags: [backend, observability]
draft: false
---

I spent the first year of my career as a developer "monitoring" systems with a database client and a lot of intuition.

Whenever something went wrong, or I suspected a bug, the script was the same: open DBeaver, look at the data, try to reproduce it on my machine and hope to find a solution. Sometimes for a problem that wasn't even an error to begin with.

Neither I nor anyone I worked with thought about how to make our lives easier and make it simpler to find out what was wrong. I found out about a bug when someone told me.

I had even heard of tools like Grafana and Prometheus. But knowing the name is different from knowing how to use them and understanding why they matter.

## What changed

Especially after I started working at a company with a huge volume, observability became part of the routine:

- **Structured logs:** you search instead of reproducing.
- **Alerts:** the system warns you before the problem becomes a ticket.
- **Tracing:** you follow a request through its many layers.
- **P95 and P99:** the average hides exactly the people who are suffering.

An example with made-up numbers for that last point: out of 100 requests, 94 respond in 100 ms and 6 take 4 seconds. The average is 334 ms, a number that describes none of them. The P95 is 4 seconds, and that is what shows people are waiting.

This is one of the topics I ignored the most early in my career, and it would have been extremely important in the systems I worked on.

But maybe that was a good thing. Along with understanding how to use it, today I have the maturity to know that an observable and traceable system is not a system that logs everything.

## The temptation to log everything

While I was still finding my way around the subject, the temptation was to log every action and every request. You might need it.

The trick is not having terabytes of data that drive the cost up and take up precious space. It is having the right information. When something breaks, the log has to show exactly what the error was and which crucial information about the flow was there at that moment.

Data that doesn't matter to the flow only adds noise. And during an incident, noise hides problems.

In Go, with `log/slog`, an illustrative example of a failed payment:

```go
slog.ErrorContext(ctx, "payment capture failed",
    "request_id", requestID,
    "order_id", order.ID,
    "customer_id", order.CustomerID,
    "provider_status", resp.StatusCode,
    "error", err,
)
```

The message is fixed, so you can search for it. The fields say which request, which order, which customer and what the provider answered. The request body is not there.

## What you keep also needs care

I think this is the most ignored part. Passwords, tokens, national ID numbers (the CPF, here in Brazil), emails, card data: once they go into a log, they end up in a place with long retention and broad access.

My rule:

- What doesn't help you diagnose **stays out**.
- What helps but is sensitive **goes in masked or as an identifier**, never as the value itself.

In the example above, `customer_id` lets you get to the customer without writing anyone's email or CPF. It is also worth checking what is inside `err`, because an error message can carry the very data you were careful not to log.

Before logging, ask: **"does this lead me to a conclusion?"**

A good log tells the story of the error. A bad log is a data dump that nobody will read, or will only skim, and that also creates risk for you and your user.

## How to start

There is no excuse anymore. With AI, the basic setup of logs, metrics and dashboards takes an hour (perhaps a few minutes), not days or weeks.

If you have a personal project running, instrument it. Understand which flows in your application need logs and which data should go into them. It is the best training there is, and a great place to practice what to log and what not to log.

Do you value observability in your systems? If so, how long did it take you to realize how important it is?
