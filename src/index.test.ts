import { expect, test } from "bun:test";
import { app } from "@/index";

test("GET / responds with 200", async () => {
  const response = await app.request("/");

  expect(response.status).toBe(200);
});
