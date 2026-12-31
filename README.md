# Goat Thoughts

Phil Connah's portfolio: what I'm building, what I've made, and where I've worked. Live at [philconnah.vercel.app](https://philconnah.vercel.app).

Laid out like [product-template](https://github.com/philcon93/product-template), without the parts a portfolio doesn't need (database, email, waitlist). See [AGENTS.md](AGENTS.md) for the layout and rules.

## Add a product or project

1. Add `apps/web/content/products/<slug>.md` or `apps/web/content/projects/<slug>.md`.
2. Add a 1280×800 image under `apps/web/public/img/products` or `apps/web/public/img/projects`.

```markdown
---
title: Tōrō
created: "2026-12-30"
image: /img/products/toro.webp
imageAlt: What the image shows, for people who can't see it
status: Live
url: https://toro-plum.vercel.app
---

Two or three sentences in Markdown.
```

`created` is the day of the repo's first commit; pages show the month and year, newest first. `status` is `Live`, `Waitlist` or `Coming soon`. Leave out `status` or `url` when there isn't one. The build fails if a field is wrong.

The About page's bio, skills, jobs and education are in `apps/web/content/about.ts`.

## Local development

```bash
pnpm install
cp .env.example apps/web/.env.local   # optional: leave the key blank to run without analytics
pnpm dev
```

## Checks

```bash
pnpm check && pnpm test:e2e
```
