---
name: hono
description: Use when writing or reviewing Hono routes, middleware, or JSX views in projects that run on Bun.
---

# Hono

- Prefer what Hono and Bun already provide before adding dependencies.
- Routes only coordinate: queries live in `src/db/`, views in components and pages.

## Structure

- `src/index.tsx`: app and routes.
- `src/components/`: one component per file, in folders by where it is used:
  - `layout/`: the layout and the pieces shared by every page.
  - `icons/`: SVG icons.
  - `home/` and other page folders: pieces used by a single page; create the folder only when needed.
  - `buttons/`: buttons and links styled as buttons.
  - Other reusable pieces: a folder named after what they are, in plural. Never a catch-all such as `ui/`, `common/` or `shared/`.
  - Never leave components directly in `components/`.
- `src/pages/`: one page per route, built with the layout and components.
- `public/static/`: static files by type (`css/`, `fonts/`, `js/`, `img/`).

## Views

- Serve static files with `serveStatic` from `@hono/bun` (not `hono/bun`).
- Respond with `c.html()`. It doesn't add a doctype; the layout does with `` html`<!doctype html>` `` from `hono/html`.
- Use `class`, not `className`.
- Components are functions; type `children` as `Child` from `hono/jsx`.
- JSON-LD goes in `dangerouslySetInnerHTML`, escaping `<` as `\u003c`; as a child, JSX escapes the quotes and breaks the JSON.
- Define `app.notFound()` and `app.onError()` with HTML pages. Never show stack traces or error details to the user.

## Forms

- Read forms with `c.req.parseBody()` and `.trim()` strings.
- Validate on the server with `hono/validator`, even if the browser validates too.
- On validation errors, respond `422` with the form and its messages.
- After a successful POST without htmx, redirect with `303`.

## Security

- Use `csrf()` from `hono/csrf`.
- Use `secureHeaders()` from `hono/secure-headers`.
- Use `bodyLimit()` from `hono/body-limit` on routes that accept bodies.
- JSX escapes everything; never bypass it with `raw()` for user content.
- Never build URLs, redirects, or `href` values from user input without validating them.

## Uploads

- Check size and real content (file signature) on the server; the MIME type sent by the browser can be faked.
- Accept only an explicit list of types; never SVG, it can contain scripts.
- Name files with `crypto.randomUUID()`; never use the user's filename.

## Run

- Production: `bun run src/index.tsx`, no build.

Docs: https://hono.dev/docs
