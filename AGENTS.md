# oscarcastaneda.dev

Personal site of Oscar Castaneda.

## Stack

- Bun 1.5, Hono 5, htmx 4, Tailwind CSS 4, SQLite (`bun:sqlite`). No bundler, no ORM.
- The Bun version is pinned in `.bun-version`; GitHub Actions reads it and warns if the server differs.
- Style with Tailwind's own classes in the components. Do not write custom classes or `@utility`.
- Fonts, colors and the theme rule live in `src/styles/app.css`. Add new design tokens there, in `@theme`.
- `public/static/css/app.css` is generated and ignored by git. Never edit it.
- Link CSS, JS and images with `asset()` from `@/assets`; it adds the version that makes long caching safe.
- Fonts are cached for a year without a version. If a font changes, rename its file.
- Write class names in full; Tailwind does not detect names built at runtime such as `text-${size}`.
- Group related classes, and keep every breakpoint and state variant of a property next to its base class, from the default up: `py-8 sm:py-12 font-title uppercase text-5xl/[0.9] sm:text-7xl/[0.9]`, never `py-8 text-5xl uppercase sm:py-12 sm:text-7xl`.
- Order the groups: layout, spacing, typography, colors and borders, effects. Set font size and line height together (`text-5xl/[0.9]`).

## Skills

Security rules live in the skills. Load the matching one before writing or reviewing code:

- `hono`: routes, views, forms, uploads.
- `htmx-4`: any `hx-*` attribute or fragment.
- `sqlite`: queries, schema, migrations.
- `auth`: login, sessions, protected routes.

## Modern web

- Before writing or changing HTML, CSS or browser JavaScript, use the `modern-web-guidance` skill.
- If its guidance conflicts with this file or the project skills, the project wins.
- Do not add polyfills or libraries it suggests without asking.

## Principles

- SEO matters: every page passes a unique title and description to the layout.
- Pass `jsonLd` to the layout only on the home page and articles; generate it for articles from their data, never by hand.
- Every new page is either public or private; if unclear, ask.
- Public pages: add the path to `paths` in `src/sitemap.ts`.
- Private pages: require authentication, send `X-Robots-Tag: noindex`, and never list them in `src/sitemap.ts` or `public/robots.txt`.
- The login page is not private, but it also sends `noindex` and stays out of the sitemap.

## Code style

- Everything in the repo is in English, with no exceptions: code, tests, UI copy, SEO titles and descriptions, URLs, docs and commits. This applies even when the conversation is in another language.
- `interface` for objects and props; `type` only when an interface can't express it.
- `function` declarations for named functions and components, not arrow functions.
- One variable per declaration.
- Import from `src/` with the `@/` alias (e.g. `@/components/layout/layout`); no barrel `index.ts` files.
- Keep existing comments: they are intentional. Short comments that label a section (e.g. `// Static files`) or explain a non-obvious block are welcome; do not comment obvious code.

## Secrets

- Secrets live in `.env`. Never commit or log them.

## Commands

- Dev: `bun run dev` (server and CSS watch)
- Build CSS: `bun run css:build`
- Format: `bun fmt`
- Verify: `bun run verify` (CSS build, format, lint, types and tests)

Run `bun run verify` before calling a task done. Never skip the pre-commit hook with `--no-verify`.
