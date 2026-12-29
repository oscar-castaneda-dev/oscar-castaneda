---
name: sqlite
description: Use when writing SQL, schemas, migrations, or database code with bun:sqlite.
---

# SQLite

Driver: `bun:sqlite`. No ORM; SQL is handwritten and read as is.

## Structure

- Connection and migrations in `src/db/db.ts`.
- One file per entity with all its queries (e.g. `src/db/projects.ts`), never in routes.
- On open: `pragma journal_mode = wal;`, `pragma foreign_keys = on;` and `pragma busy_timeout = 5000;`.
- Ignore `app.db*` in git.

## Migrations

- An ordered array of SQL strings, tracked with `pragma user_version`.
- On startup, run pending migrations in order, each inside a transaction.
- Append only: never edit or reorder an applied migration; fix mistakes with a new one.

## Schema

- Tables are `strict`.
- Every foreign key declares `on delete`.
- Add indexes for columns used in `where`, `order by`, or joins.

## Queries

- Lowercase SQL in a multiline template prefixed with `/* sql */`.
- Always pass values with `?`; never interpolate with `${}`.
- If a column or order depends on the user, pick from a fixed list.
- For `in (...)`, generate one `?` per value.
- For `like` with user input, escape `\`, `%` and `_`, and write `escape '\\'` in the template (JS turns `\\` into `\`).
- Group related writes in `db.transaction()`; its function must be synchronous.
- Type results with `as` (e.g. `.all() as Project[]`).
- Use `returning *` on inserts.

## Data

- Money as integer cents (`amount_cents integer`).
- Dates as ISO 8601 text (`2026-11-04`).
- Timestamps in UTC from `new Date().toISOString()`; never compare them with `datetime('now')`, its format is different.

Docs: https://bun.sh/docs/runtime/sqlite
