import { expect, test } from "bun:test";
import { app } from "@/index";

test("GET / responds with 200", async () => {
  const response = await app.request("/");

  expect(response.status).toBe(200);
});

test("GET /about responds with its title", async () => {
  const response = await app.request("/about");
  const body = await response.text();

  expect(response.status).toBe(200);
  expect(body).toContain("<title>About | Oscar Castaneda</title>");
});

test("GET an unknown path responds with the 404 page", async () => {
  const response = await app.request("/missing");
  const body = await response.text();

  expect(response.status).toBe(404);
  expect(response.headers.get("Content-Type")).toStartWith("text/html");
  expect(body).toContain("<title>Page not found | Oscar Castaneda</title>");
  expect(body).not.toContain('rel="canonical"');
  expect(body).not.toContain('property="og:url"');
});

test.each([
  "/static/css/app.css",
  "/static/fonts/BebasNeue.woff2",
  "/static/fonts/inter-latin-wght-normal.woff2",
  "/static/js/htmx.min.js",
  "/static/js/theme.js",
])("GET %s responds with 200", async (path) => {
  const response = await app.request(path);

  expect(response.status).toBe(200);
});

test("GET /robots.txt allows crawling and links the sitemap", async () => {
  const response = await app.request("/robots.txt");
  const body = await response.text();

  expect(response.status).toBe(200);
  expect(response.headers.get("Content-Type")).toStartWith("text/plain");
  expect(body).toContain("Allow: /");
  expect(body).toContain("Sitemap: https://oscarcastaneda.dev/sitemap.xml");
});

test("GET /sitemap.xml lists the public pages", async () => {
  const response = await app.request("/sitemap.xml");
  const body = await response.text();

  expect(response.status).toBe(200);
  expect(response.headers.get("Content-Type")).toStartWith("application/xml");
  expect(body).toContain("<loc>https://oscarcastaneda.dev/</loc>");
  expect(body).toContain("<loc>https://oscarcastaneda.dev/about</loc>");
});

test("GET / includes canonical and Open Graph metadata", async () => {
  const response = await app.request("/");
  const body = await response.text();

  expect(body).toContain(
    '<link rel="canonical" href="https://oscarcastaneda.dev/"',
  );
  expect(body).toContain('<meta property="og:title" content="Oscar Castaneda"');
  expect(body).toContain(
    '<meta property="og:url" content="https://oscarcastaneda.dev/"',
  );
});

test("GET / includes the share image, favicon and htmx", async () => {
  const response = await app.request("/");
  const body = await response.text();

  expect(body).toContain(
    'content="https://oscarcastaneda.dev/static/img/og.png"',
  );
  expect(body).toContain('href="/static/img/favicon.svg?v=');
  expect(body).toContain('src="/static/js/htmx.min.js?v=');
});

test("GET / includes valid JSON-LD", async () => {
  const response = await app.request("/");
  const body = await response.text();
  const match = body.match(
    /<script type="application\/ld\+json">(.*?)<\/script>/s,
  );
  const data = JSON.parse(match?.[1] ?? "");

  expect(data["@type"]).toBe("WebSite");
  expect(data.name).toBe("Oscar Castaneda");
});

test("GET / links the site name to the home page", async () => {
  const response = await app.request("/");
  const body = await response.text();

  expect(body).toContain('href="/">Oscar.</a>');
});

test("GET / includes the theme switcher", async () => {
  const response = await app.request("/");
  const body = await response.text();

  expect(body).toContain('<meta name="color-scheme" content="light dark"');
  expect(body).toContain('src="/static/js/theme.js?v=');
  expect(body).toContain('id="theme-switcher"');

  for (const theme of ["system", "light", "dark"]) {
    expect(body).toContain(`name="theme" value="${theme}"`);
  }
});

test("GET / links a versioned stylesheet that is cached for a year", async () => {
  const page = await app.request("/");
  const body = await page.text();
  const url = body.match(/\/static\/css\/app\.css\?v=[a-z0-9]+/)?.[0] ?? "";
  const response = await app.request(url);

  expect(url).not.toBe("");
  expect(response.status).toBe(200);
  expect(response.headers.get("Cache-Control")).toBe(
    "public, max-age=31536000, immutable",
  );
});

test.each([
  ["/static/fonts/BebasNeue.woff2", "public, max-age=31536000, immutable"],
  ["/static/img/og.png", "public, max-age=3600"],
  ["/static/css/missing.css?v=1", null],
])("GET %s sends Cache-Control %p", async (path, expected) => {
  const response = await app.request(path);

  expect(response.headers.get("Cache-Control")).toBe(expected);
});

test("GET / sends a Content Security Policy", async () => {
  const response = await app.request("/");

  expect(response.headers.get("Content-Security-Policy")).toBe(
    "default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  );
});
