---
title: "Rules should be enforced, not remembered"
description: "Now the rule breaks the build: checks instead of prose, the test as the contract, context on demand and agents in parallel."
date: 2026-11-19
type: project
tags: [ai, agents, architecture, testing]
draft: false
---

I watched a [talk by Lauren Tan about AI producing slop in codebases](https://www.youtube.com/watch?v=O_zcc6Xl12g) and one part really caught my attention: the idea of organic architecture, or gardening.

AI replicates whatever is in the codebase. An outdated comment, a stray doc, a temporary workaround nobody removed: it all becomes the pattern, because the agent sees it and copies it. When agents grow the architecture organically, it needs control and trust. And that trust cannot depend on a human in the middle of the loop reviewing everything.

I decided to apply this to a personal project.

## A rule a computer can decide becomes a check

Prose does not hold. I audited 10 `AGENTS.md` files (796 lines): 19% (~148 lines) were rules of this kind. About 34 were already enforced by CI or lint and only repeated it, and about 114 could become checks. The audit itself found code breaking those rules.

What I did:

- Fixed the existing violations first, so the checks were born green.
- Configured `golangci-lint` with error messages that already say what the correct alternative is.
- Wrote CI scripts for what no linter covers: no comments in code, test names, behavior changes require a test, and mock drift.
- Set up Claude Code and pre-commit hooks for feedback in seconds.
- Turned each enforced rule into one line pointing to its check, or deleted it.

`AGENTS.md` kept only what requires judgment: domain contracts, pitfalls and the reasons behind things.

## The test is the contract

Nobody hires a "Query Engineer", yet "Prompt Engineer" is a topic on LinkedIn again. The job title matters least. What matters is how you tell the AI what it needs to do, and the most precise way I found is writing the test.

Once AI started writing a good part of my code, I stopped reviewing the implementation as much and started reviewing the test. The model writes plausible code very fast, and plausible is not the same as correct. Explaining in prose what I want leaves room for interpretation. A test doesn't.

### One case file, two languages

In [Legnaris](https://legnaris.paulovalleriote.io/), my character sheet project, the same behavior has to be validated on the server, in Go, and also on the client, in TypeScript, and both have to answer the same way. Dice expressions such as `1d20` are one such case. So the two test suites read the same case file, [`testdata/dice/vectors.json`](https://github.com/paulo-valleriote/legnaris/blob/c021bf984b117398e9bd785bfac6bbff6a13511d/testdata/dice/vectors.json). It is the contract: the AI is only done when it passes.

An excerpt, with one valid and one invalid case:

```json
{
  "valid": [
    { "name": "implicit one die", "expr": "d20", "canonical": "1d20" }
  ],
  "invalid": [
    { "name": "empty", "expr": "", "class": "empty" }
  ]
}
```

In Go, [`parse_test.go`](https://github.com/paulo-valleriote/legnaris/blob/c021bf984b117398e9bd785bfac6bbff6a13511d/backend/internal/dice/parse_test.go) walks through the cases:

```go
for _, vec := range set.Valid {
    t.Run("Happy path: "+vec.Name, func(t *testing.T) {
        expr, err := dice.Parse(vec.Expr)
        require.NoError(t, err)
        assert.Equal(t, vec.Canonical, expr.String())
    })
}
for _, vec := range set.Invalid {
    t.Run("Error: "+vec.Name, func(t *testing.T) {
        _, err := dice.Parse(vec.Expr)
        require.Error(t, err)
        assert.Equal(t, vec.Class, classOf(t, err))
    })
}
```

In TypeScript, [`dice_parse.test.ts`](https://github.com/paulo-valleriote/legnaris/blob/c021bf984b117398e9bd785bfac6bbff6a13511d/web/src/test/dice_parse.test.ts) consumes the same lists:

```ts
it.each(diceVectors.valid)('Happy path: $name ($expr)', ({ expr, canonical }) => {
  const parsed = parseDice(expr);
  expect(parsed.ok).toBe(true);
  if (parsed.ok) {
    expect(canonicalForm(parsed.value)).toBe(canonical);
  }
});

it.each(diceVectors.invalid)('Error: $name is refused as $class', ({ expr, class: reason }) => {
  const parsed = parseDice(expr);
  expect(parsed.ok).toBe(false);
  if (!parsed.ok) {
    expect(parsed.error.class).toBe(reason);
  }
});
```

If either side reads an expression differently, that side's test fails.

### What I now require

- Edge cases before the happy path.
- Integration against real infrastructure.
- A clean race detector.

The race detector has already found a recursive lock that hung when a writer was queued, something I would not have seen by reading the code.

If AI writes the code, the test is what separates plausible from correct.

## Context on demand instead of 60 thousand lines of docs

The repository carried ~60 thousand lines of design documentation (40 specs, 14 ADRs, dated runbooks), much of it outdated and with no entry point. Old docs are dangerous for an agent: it reads them, believes them and replicates them. I had already dropped spec-driven development and code comments (I now use mattpocock's skills).

I replaced it all with a `context.md` index and one `context/<feature>.md` per feature (12 files). The agent loads only the feature it is working on, and CI requires that touching feature X updates `context/X.md`. About 65 thousand lines were removed.

## How I scaled execution

- I create the epic using `/grilling` to cover what I missed and gather more context on the feature.
- Opus plans, breaks the epic into small tasks with a closed spec, and integrates the results.
- DeepSeek implements the tasks in parallel, each in its own git worktree.
- A reviewer, also DeepSeek, analyzes every diff.
- CI and hooks are the final judge. If the implementer gets a convention wrong, the build says so and I don't have to trust that it "read" `AGENTS.md`.

This refactor was ~50 tasks, delivered in parallel within a few hours, on the same day.
