import { serveStatic } from "@hono/bun";
import { Hono } from "hono";
import { HomePage } from "@/pages/home";

export const app = new Hono();

app.use("/static/*", serveStatic({ root: "./public" }));

app.get("/", (c) => {
  return c.html(<HomePage />);
});

export default {
  port: 3000,
  hostname: "127.0.0.1",
  fetch: app.fetch,
};
