# paulovalleriote.io

<p align="center"><img src="docs/assets/banner.png" alt="paulovalleriote.io, a project by Paulo Valleriote: my blog and portfolio, how I think and not only what I shipped. Astro, TypeScript, MDX, i18n, GitHub Pages." width="100%"></p>

[![Deploy](https://img.shields.io/github/actions/workflow/status/paulo-valleriote/blog/deploy.yml?branch=main&style=flat-square&label=deploy&labelColor=1B2632)](https://github.com/paulo-valleriote/blog/actions/workflows/deploy.yml)
![Astro](https://img.shields.io/badge/framework-Astro-BC52EE?style=flat-square&labelColor=1B2632)
![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6?style=flat-square&labelColor=1B2632)
[![Code under MIT license](https://img.shields.io/badge/code-MIT-8A6A3F?style=flat-square&labelColor=1B2632)](LICENSE)

**My personal blog and portfolio, for recruiters and engineers who want to see how I work.** It holds behind-the-scenes write-ups of my projects and notes on technical subjects, in English and Brazilian Portuguese.

**Live site:** [paulovalleriote.io](https://paulovalleriote.io) · [Versão em português](https://paulovalleriote.io/pt-br/)

<p align="center"><img src="docs/assets/hld.png" alt="High-level design: I push posts in both languages to the GitHub repository, GitHub Actions tests and builds the Astro site on main, GitHub Pages serves the static files and the reader reads them in English or Portuguese." width="100%"></p>

<p align="center"><sub>A simplified view. The decisions behind it are in <a href="#architecture">Architecture</a>.</sub></p>

![Home page of the blog: greeting, name, current role, a button to the articles, LinkedIn and GitHub links, and an illustration of a person with a laptop](docs/assets/home.png)

## Why

A portfolio that shows how I think, not only what I shipped: behind-the-scenes write-ups of real projects and technical notes.

## Features

- **Two kinds of posts:** project write-ups and technical notes, in Markdown or MDX.
- **Tags:** every post has them, and the articles page filters by tag (`/articles/?tag=ai`).
- **Bilingual:** every page exists in English and Brazilian Portuguese.
- **Parity check:** the build fails if a post is missing a language, or if its date, type, tags or draft flag differ between them.
- **Drafts:** they show in `npm run dev` and are left out of the build.
- **Portfolio:** about, projects, experience and social links on the home page.
- **Shared identity:** the colors come from [Legnaris](https://legnaris.paulovalleriote.io/), another project of mine.

## Getting started

You need Node.js 22.23.4 or later (checked with Node 24). Everything is free and runs on your machine.

```sh
git clone https://github.com/paulo-valleriote/blog.git
cd blog
npm install
npm run dev
```

Open the address Astro prints in the terminal.

## Usage

To publish a post, create a file with the same name in `src/content/posts/en/` and `src/content/posts/pt-br/`:

```yaml
---
title: "..."
description: "..."
date: 2026-01-31
type: project   # or note
tags: [ai]      # one or more ids from src/lib/tags.ts
draft: false
---
```

`date`, `type`, `tags` and `draft` must match between the two languages. A push to `main` publishes the site.

| Content | Path |
| --- | --- |
| About me | `src/content/about/` |
| Experience, projects and social links | `src/lib/profile.ts` |
| Interface strings | `src/lib/ui.ts` |
| Tags and their labels | `src/lib/tags.ts` |

The email link only appears when `PUBLIC_CONTACT_EMAIL` is set, either in a local `.env` file or as a GitHub Actions repository variable.

## Architecture

| Concern | How | Why |
| --- | --- | --- |
| Hosting | Astro builds static files and GitHub Actions deploys them to GitHub Pages on every push to `main` | There is no server to operate. |
| Languages | English at the root and Portuguese under `/pt-br/`, checked when posts are loaded | A missing translation stops the build instead of reaching a reader. |
| Content | Posts are typed content collections in the repository | Writing and publishing both go through Git. |

## Limitations

- Every post has to be written twice. There is no single-language post.
- The site is static: no comments, accounts or server-side features.
- It is young, with one published article.

## Development

| Command | What it does |
| --- | --- |
| `npm test` | Tests of the parity check |
| `npm run build` | Production build in `dist/`, without drafts |
| `npm run preview` | Serves the production build |

## Links

- [Product notes](PRODUCT.md) (in Portuguese)

## License

The code is under the [MIT license](LICENSE). My texts, illustration and images are all rights reserved.

Built by Paulo Valleriote · [GitHub](https://github.com/paulo-valleriote) · [LinkedIn](https://www.linkedin.com/in/paulovalleriote)
