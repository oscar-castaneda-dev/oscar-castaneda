import { html } from "hono/html";
import type { Child } from "hono/jsx";
import { asset } from "@/assets";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { site } from "@/site";

interface LayoutProps {
  title: string;
  description: string;
  /** Omit it on pages without a URL of their own, such as the 404. */
  path?: string;
  image?: string;
  jsonLd?: object;
  children: Child;
}

export function Layout({
  title,
  description,
  path,
  image = site.image,
  jsonLd,
  children,
}: LayoutProps) {
  const url = path && new URL(path, site.url).href;
  const imageUrl = new URL(image, site.url).href;

  return (
    <>
      {html`<!doctype html>`}
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          {/* Theme: runs before the first paint to avoid a flash of the wrong colors */}
          <meta name="color-scheme" content="light dark" />
          <script src={asset("/static/js/theme.js")}></script>
          <title>{title}</title>
          <meta name="description" content={description} />
          {url && <link rel="canonical" href={url} />}
          {/* Open Graph: link preview when the page is shared on social apps */}
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={site.name} />
          <meta property="og:locale" content={site.locale} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          {url && <meta property="og:url" content={url} />}
          <meta property="og:image" content={imageUrl} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={title} />
          <meta name="twitter:card" content="summary_large_image" />
          <link
            rel="icon"
            href={asset("/static/img/favicon.svg")}
            type="image/svg+xml"
          />
          <link
            rel="preload"
            href="/static/fonts/inter-latin-wght-normal.woff2"
            as="font"
            type="font/woff2"
            crossorigin="anonymous"
          />
          <link
            rel="preload"
            href="/static/fonts/BebasNeue.woff2"
            as="font"
            type="font/woff2"
            crossorigin="anonymous"
          />
          <link rel="stylesheet" href={asset("/static/css/app.css")} />
          <script src={asset("/static/js/htmx.min.js")} defer></script>
          {/* JSON-LD: structured data that describes the page to search engines */}
          {jsonLd && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
              }}
            />
          )}
        </head>
        <body class="flex flex-col min-h-svh bg-background text-foreground antialiased">
          <Header />
          <main class="flex flex-col grow">{children}</main>
          <Footer />
        </body>
      </html>
    </>
  );
}
