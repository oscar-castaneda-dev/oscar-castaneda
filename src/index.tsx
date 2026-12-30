import { serveStatic } from "@hono/bun";
import { Hono } from "hono";
import { HomePage } from "@/pages/home";
import { renderSitemap } from "@/sitemap";

export const app = new Hono();

// Static files
app.use("/static/*", serveStatic({ root: "./public" }));

// SEO
app.get("/robots.txt", serveStatic({ path: "./public/robots.txt" }));

app.get("/sitemap.xml", (c) => {
  return c.body(renderSitemap(), 200, { "Content-Type": "application/xml" });
});

// Pages
app.get("/", (c) => {
  return c.html(<HomePage />);
});

// Server
export default {
  port: 3000,
  hostname: "127.0.0.1",
  fetch: app.fetch,
};
