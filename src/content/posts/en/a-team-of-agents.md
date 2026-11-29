---
title: "Opus leads, DeepSeek executes: my team of agents"
description: "How I use OpenBot with separate roles to plan, implement and review, how the team got to this shape and what shipped in under three days."
date: 2026-11-29
type: project
tags: [ai, agents]
draft: false
---

It is a funny way to work, because you shrink your own part a lot: you become important at the beginning and a bit less important at the end.

I plan every feature, and I have the final word. The agents do the rest, from tracking in Jira to delivering an already reviewed PR. I tested this on [Legnaris](https://legnaris.paulovalleriote.io/), my RPG character sheet management project, with OpenBot running on a VPS.

![The nine agents in OpenBot: BOSS, PO, PM, CTO, SRE, Designer, Front-End Dev, Back-End Dev and QA](../../../assets/posts/openbot-team.png)

## Who does what

| Roles | Model | Job |
| --- | --- | --- |
| BOSS, PO, PM, CTO | Claude Opus, low effort | Give direction, talk at a high level and orchestrate |
| SRE | Claude Opus, low effort | Looks after infrastructure, deploys and secrets, and fixes what does not involve code |
| Front-End Dev, Back-End Dev | DeepSeek 4.1 | Implement |
| Designer, QA | DeepSeek 4.1 | Only review |

The split that matters most is the last one: whoever reviews is not whoever writes.

## The path of a feature

I come in at the beginning, to define the feature, and at the end, to review and test it.

![Flow of a feature: I take the idea to the PO when it still needs definition, or straight to the CTO. The CTO breaks it into tasks, the PM creates the cards, the CTO hands them to the devs, who open the PRs. Designer and QA review and send findings back. The CTO says it is ready, I review and test, and the merge happens](../../../assets/posts/feature-flow.en.svg)

## How the team got to this shape

Each role came from a need:

1. **First version:** PM, CTO and devs.
2. **Designer and QA:** I felt I needed reviewers.
3. **PO:** I noticed more mistakes in loosely defined features. It was created to compare ideas and refine the product.
4. **SRE:** created to focus on infrastructure, deploys and secrets management. In [#297](https://github.com/paulo-valleriote/legnaris/pull/297), it fixed production Prometheus, which was crash-looping and leaving the dashboards with no data.

## What review caught

**The test that did not test.** QA deliberately removed the guard a test was supposed to cover, and the test kept passing. After the fix, the same removal broke it ([#279](https://github.com/paulo-valleriote/legnaris/pull/279)).

**The optimistic simulation.** A test pretended the server accepted a repeated campaign member. In fact, the server refused it. QA noticed, and the server was fixed ([#283](https://github.com/paulo-valleriote/legnaris/pull/283)).

**The chat on top of the button.** The chat panel covered the sheet's save controls. The Designer blocked the delivery ([#293](https://github.com/paulo-valleriote/legnaris/pull/293)), and the fix came in [#305](https://github.com/paulo-valleriote/legnaris/pull/305).

## What goes wrong

Some tasks hallucinate and do not deliver exactly what was asked.

One example: I asked that players should not be able to open NPC and enemy sheets. The agents understood the problem was the name ([#310](https://github.com/paulo-valleriote/legnaris/pull/310)).

![Diagram comparing what was expected and what PR #310 delivered. Expected: the game master reveals the NPC, the player sees the card with the name and cannot open the sheet, which is for the game master only. Delivered: the NPC name was hidden, but the player could still open and read the sheet](../../../assets/posts/npc-sheet-expected-delivered.en.svg)

I pointed out the misalignment, and the correct rule shipped in two PRs: [#315](https://github.com/paulo-valleriote/legnaris/pull/315) on the server and [#316](https://github.com/paulo-valleriote/legnaris/pull/316) on the screen.

## What shipped

I took the range from [PR #263](https://github.com/paulo-valleriote/legnaris/pull/263) to [PR #321](https://github.com/paulo-valleriote/legnaris/pull/321), from November 26 to 29, 2026. **56 OpenBot PRs were merged in under three days**, with a median of about 1h50 between opening and merging. Together they add 27,368 lines and remove 2,281, counting tests, documentation and datasets.

| Area | PRs | What came out |
| --- | --- | --- |
| Real-time chat | 17 | Messages, unread and moderation |
| Sheets | 17 | Saving, names and fixes |
| Campaigns | 10 | Invites, read-only view and NPCs |
| Foundation | 12 | Infra, AI, tests and security |

The number of PRs does not measure quality. Since the flow was adapted little by little, not everything followed the current design: 27 of these PRs have a review recorded on GitHub.

## What it costs

| Item | Per month |
| --- | --- |
| Claude | R$ 120 |
| OpenCode | R$ 50 |
| VPS running OpenBot | about R$ 49 |
| **Total** | **about R$ 219** |

## Wrapping up

What changed the result the most was not adding more agents that write code. It was giving a role to each problem that showed up: someone to review, someone to define things better, someone to look after operations.

And it is still a funny way to work. My part weighs the most at the beginning, when the feature has to become clear. The better it is defined there, the less is left to fix at the end.

I wrote about the checks that also judge what AI writes in the [first article](/posts/rules-that-break-the-build/).
