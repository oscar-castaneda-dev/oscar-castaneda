import { html } from "hono/html";
import type { Child } from "hono/jsx";

interface LayoutProps {
  title: string;
  description: string;
  children: Child;
}

export function Layout({ title, description, children }: LayoutProps) {
  const year = String(new Date().getFullYear());

  return (
    <>
      {html`<!doctype html>`}
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description} />
          <link
            rel="preload"
            href="/static/fonts/BebasNeue.woff2"
            as="font"
            type="font/woff2"
            crossorigin="anonymous"
          />
          <link rel="stylesheet" href="/static/css/styles.css" />
        </head>
        <body>
          <header>header</header>
          <main>{children}</main>
          <footer>{year}</footer>
        </body>
      </html>
    </>
  );
}
