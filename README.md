# paulovalleriote.io

    npm install
    npm run dev      # inclui rascunhos
    npm test
    npm run build    # rascunhos ficam de fora

## Escrever um post

Crie o mesmo nome de arquivo em `src/content/posts/en/` e `src/content/posts/pt-br/`
(`.md` ou `.mdx`):

    ---
    title: "..."
    description: "..."
    date: 2026-01-31
    type: project   # ou note
    draft: false
    ---

O build falha se faltar um idioma ou se `date`, `type` ou `draft` diferirem.

## Conteúdo fixo

- Sobre mim: `src/content/about/{en,pt-br}.md`.
- Contatos: rodapé em `src/layouts/Base.astro`. O link de email só aparece se
  `PUBLIC_CONTACT_EMAIL` estiver definido (`.env` local e, no GitHub, em
  Settings → Secrets and variables → Actions → Variables).
- Ilustração: `src/assets/hero-illustration.png` (gerada no ChatGPT).

## Deploy

Push na `main` publica via GitHub Actions. No repositório: Settings → Pages →
Source "GitHub Actions" e Custom domain `paulovalleriote.io`.
