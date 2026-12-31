# Coding standards

Judgement calls for reviewers. Do not restate what ESLint, Prettier, or TypeScript already enforce.

- Pages are server components. Use `"use client"` only for what needs the browser: the menu, theme, card clicks, analytics and the painting.
- The site must work without WebGL. The painting is decoration, so nothing may depend on it.
- Review analytics against [docs/analytics.md](docs/analytics.md).
- Prefer a plain component to a new dependency.
