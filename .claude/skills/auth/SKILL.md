---
name: auth
description: Use when writing or reviewing login, sessions, or protected routes.
---

# Auth

Single admin user. Server-side sessions in SQLite; no JWT, no sign-up.

## Users

- The admin is created with a CLI script, never from the web.
- Hash passwords with `Bun.password.hash()`; check with `Bun.password.verify()`.
- Login errors use the same message for a wrong email or password.
- Limit failed logins per IP (e.g. 5 every 15 minutes).
- Trust `X-Forwarded-For` only when it is set by our own reverse proxy.

## Sessions

- Token: 32 random bytes from `crypto.getRandomValues()`.
- Store only a SHA-256 hash of the token in the `sessions` table.
- Sessions expire; check `expires_at` on every request and delete expired rows.
- Create a new session on every login.
- Logout deletes the session row and the cookie.
- Changing the password deletes all sessions.

## Cookie

- Set with `setCookie()` from `hono/cookie`.
- `httpOnly`, `secure`, `sameSite: "Lax"`, `path: "/"`, with `maxAge`.
- `secure` may be off only in local development.

## CSRF

- Apply `csrf()` from `hono/csrf` to the whole app.
- Login and logout are `POST`; `GET` routes never change data, except deleting expired sessions.

## Protected routes

- Protect `/admin/*` with one middleware; never check route by route.
- Without a valid session, redirect to `/login`.
- For htmx requests (`HX-Request` header), return 204 with `HX-Redirect: /login` instead of a 3xx.
- Login and admin pages send `Cache-Control: no-store`.
