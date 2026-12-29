---
name: htmx-4
description: Use when writing or reviewing htmx code in projects that use htmx 4.
---

# htmx 4

Version 4.0.2, served from `public/static/js/`.

- State lives on the server; HTML reflects it.
- The app must work without JS; htmx only enhances it.
- Any JSON API (e.g. for mobile apps) is separate from HTML routes.

## Server

- Respond with HTML, never JSON.
- Every form has `action` and `method` besides `hx-*`.
- Return a fragment only when `HX-Request-Type` is `partial`; otherwise a full page or redirect.
- If a URL varies by `HX-Request-Type`, add `Vary: HX-Request-Type`.
- Every URL pushed to history (`hx-push-url`) must load as a full page.
- Protected fragments check the session like full pages do.

## Security

- Never build `hx-*` attribute values from user input.
- Only request same-origin URLs.

## Attributes

- Put each attribute on the element that uses it.
- Inherit to children with `:inherited` (e.g. `hx-confirm:inherited`).
- 4xx and 5xx responses are swapped; target them with `hx-status:422="target:#errors"`.
- Update several parts with `<hx-partial hx-target="...">`.
- `hx-disable` disables elements during a request; `hx-ignore` makes htmx skip a block.
- `hx-delete` doesn't send the form's data; add `hx-include="closest form"` if needed.

## Events and scripting

- Events are named `htmx:phase:action` (e.g. `htmx:after:request`).
- Handle errors with `htmx:error` or `htmx:response:error`.
- Try native HTML before JS: `<dialog>`, `<details>`, `popover`.
- If JS is needed: `hx-on:event` first, then `hx-live` (separate extension) or Alpine.
- Debug with `htmx.config.logAll = true`.

Docs: https://four.htmx.org/docs
