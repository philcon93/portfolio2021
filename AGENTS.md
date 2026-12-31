# Agent instructions

A static portfolio site. It follows the studio's [product-template](https://github.com/philcon93/product-template) layout, minus the packages it has no use for.

## Layout

| Path                           | What it is                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------- |
| `product.json`                 | Site identity: slug (the `product` tag on analytics events), name and description         |
| `apps/web`                     | Next.js app: Home, About, Products and Projects                                           |
| `apps/web/content/products`    | One markdown file per product                                                             |
| `apps/web/content/projects`    | One markdown file per one-off project                                                     |
| `apps/web/content/about.ts`    | Bio, skills, jobs and education                                                           |
| `apps/web/lib/items.ts`        | Reads, checks and sorts the markdown files                                                |
| `apps/web/components/painting` | The home page's painting, a WebGL shader that only shows where the pointer leaves ripples |

## Commands

Scripts live in the root [`package.json`](package.json). How to verify work: [shared agent workflow](https://raw.githubusercontent.com/philcon93/dev-config/main/docs/agent-workflow.md). Shared lint, hooks and CI: [philcon93/dev-config](https://github.com/philcon93/dev-config).

Reviewers: [CODING_STANDARDS.md](CODING_STANDARDS.md).

## Definition of done

Lint, typecheck, unit tests, build and e2e all pass. New behaviour has tests. UI checked at 390px and desktop widths, in light and dark mode. The PR description explains what changed and how to verify it on the Vercel preview.

## Next.js

This is Next.js 16. APIs differ from older versions: read the relevant guide in `apps/web/node_modules/next/dist/docs/` before writing Next.js code. Every page is static, so Cache Components, which the template turns on, is off here.

## Content rules

- Describe only what an item's own repo or site shows. Never invent users, numbers or features.
- `anniversary` is a personal page. Never add its address, its repo's name, anyone's name, or photos beyond the one screenshot Phil chose.

## Never

- Commit secrets. Use `apps/web/.env.local` (gitignored) and Vercel environment variables.
- Force-push or change branch protection.
- Add paid services or dependencies with restrictive licences without asking.
