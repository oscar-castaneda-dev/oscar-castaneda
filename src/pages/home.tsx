import { Layout } from "@/components/layout";
import { site } from "@/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  author: {
    "@type": "Person",
    name: site.name,
    url: site.url,
  },
};

export function HomePage() {
  return (
    <Layout
      title="Oscar Castaneda"
      description="Personal site of Oscar Castaneda: articles and notes on web development."
      path="/"
      jsonLd={jsonLd}
    >
      <section class="mx-auto max-w-7xl px-4 sm:px-8">
        <p></p>
      </section>
    </Layout>
  );
}
