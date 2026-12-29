# oscarcastaneda.dev

Personal site of Oscar Castaneda.

## Stack

- Bun 1.5, Hono 5, htmx 4, SQLite (`bun:sqlite`). No bundler, no ORM.
- Plain CSS in `public/static/css/`, imported from `styles.css`. No utility classes.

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

## Code style

- Everything in the repo is in English, with no exceptions: code, tests, UI copy, SEO titles and descriptions, URLs, docs and commits. This applies even when the conversation is in another language.
- `interface` for objects and props; `type` only when an interface can't express it.
- `function` declarations for named functions and components, not arrow functions.
- One variable per declaration.
- Import from `src/` with the `@/` alias (e.g. `@/components/layout`); no barrel `index.ts` files.
- No comments unless asked, except the `/* sql */` prefix.

## Secrets

- Secrets live in `.env`. Never commit or log them.

## Commands

- Dev: `bun run dev`
- Format: `bun fmt`
- Verify: `bun run verify` (format, lint, types and tests)

Run `bun run verify` before calling a task done. Never skip the pre-commit hook with `--no-verify`.
