# paulovalleriote.io

My personal blog and portfolio: behind-the-scenes write-ups of my projects and
notes on technical subjects, in English and Brazilian Portuguese.

**→ [paulovalleriote.io](https://paulovalleriote.io)** ·
[Versão em português](https://paulovalleriote.io/pt-br/)

## Highlights

- Static site built with [Astro](https://astro.build), with posts written in
  Markdown or MDX.
- Bilingual by construction: the build fails if a post is missing a language.
- Deployed to GitHub Pages by GitHub Actions on every push to `main`.
- Colors borrowed from [Legnaris](https://legnaris.paulovalleriote.io/), another
  project of mine.

## Running locally

```sh
npm install
npm run dev      # includes drafts
npm test
npm run build    # drafts are left out
```

## Writing a post

Create a file with the same name in `src/content/posts/en/` and
`src/content/posts/pt-br/`:

```yaml
---
title: "..."
description: "..."
date: 2026-01-31
type: project   # or note
draft: false
---
```

`date`, `type` and `draft` must match between the two languages.

## Where things live

| Content | Path |
|---|---|
| About me | `src/content/about/` |
| Experience, projects and social links | `src/lib/profile.ts` |
| Interface strings | `src/lib/ui.ts` |

The email link only appears when `PUBLIC_CONTACT_EMAIL` is set, either in a local
`.env` file or as a GitHub Actions repository variable.
