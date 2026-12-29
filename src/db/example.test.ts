import { expect, test } from "bun:test";
import { findExample, insertExample } from "@/db/example";

test("insertExample ignores duplicate messages", () => {
  const message = "Duplicate test";
  const first = insertExample(message);
  const second = insertExample(message);

  expect(first?.message).toBe(message);
  expect(second).toBeNull();
  expect(findExample(message)).toEqual(first);
});
