import { db } from "@/db/db";

export interface Example {
  id: number;
  message: string;
}

export function insertExample(message: string) {
  return db
    .query(
      /* sql */ `
        insert into example (message)
        values (?)
        on conflict (message) do nothing
        returning *
      `,
    )
    .get(message) as Example | null;
}

export function findExample(message: string) {
  return db
    .query(
      /* sql */ `
        select id, message
        from example
        where message = ?
      `,
    )
    .get(message) as Example | null;
}
