import { Hono } from "hono";
import { findExample, insertExample } from "@/db/example";

const exampleMessage = "Hello from SQLite!";

insertExample(exampleMessage);
console.log(findExample(exampleMessage));

export const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello World!");
});

export default {
  port: 3000,
  hostname: "127.0.0.1",
  fetch: app.fetch,
};
