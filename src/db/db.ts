import { Database } from "bun:sqlite";

interface UserVersion {
  user_version: number;
}

const migrations = [
  /* sql */ `
    create table example (
      id integer primary key,
      message text not null unique
    ) strict;
  `,
];

export function openDatabase(path: string) {
  const db = new Database(path, { create: true, strict: true });

  db.run("pragma journal_mode = wal;");
  db.run("pragma foreign_keys = on;");
  db.run("pragma busy_timeout = 5000;");
  migrate(db);

  return db;
}

function migrate(db: Database) {
  const { user_version: version } = db
    .query("pragma user_version;")
    .get() as UserVersion;

  for (const [index, migration] of migrations.entries()) {
    if (index < version) continue;

    db.transaction(() => {
      db.run(migration);
      db.run(`pragma user_version = ${index + 1};`);
    })();
  }
}

export const db = openDatabase(process.env.DATABASE_PATH || "app.db");
