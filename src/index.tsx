import { serveStatic } from "@hono/bun";
import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import { cacheStatic } from "@/assets";
import { AboutPage } from "@/pages/about";
import { FakeProjectPage } from "@/pages/fake-project";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { renderSitemap } from "@/sitemap";

export const app = new Hono();

// Security headers: the browser only loads scripts, styles, images and fonts from this domain
app.use(
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'none'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
    },
    xFrameOptions: "DENY",
    crossOriginResourcePolicy: false,
    referrerPolicy: false,
    strictTransportSecurity: false,
    xContentTypeOptions: false,
  }),
);

// Static files
app.use("/static/*", cacheStatic, serveStatic({ root: "./public" }));

// SEO
app.get("/robots.txt", serveStatic({ path: "./public/robots.txt" }));

app.get("/sitemap.xml", (c) => {
  return c.body(renderSitemap(), 200, { "Content-Type": "application/xml" });
});

// Pages
app.get("/", (c) => {
  return c.html(<HomePage />);
});

app.get("/about", (c) => {
  return c.html(<AboutPage />);
});

app.get("/fake-project", (c) => {
  return c.html(<FakeProjectPage />);
});

// Not found
app.notFound((c) => {
  return c.html(<NotFoundPage />, 404);
});

// Server
export default {
  port: 3000,
  hostname: process.env.BIND_HOST ?? "127.0.0.1",
  fetch: app.fetch,
};
