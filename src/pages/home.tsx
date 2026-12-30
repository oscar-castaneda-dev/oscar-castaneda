import { Layout } from "@/components/layout/layout";
import { ProjectList } from "@/components/home/project-list";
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
      description="Personal site of Oscar Castaneda: projects, articles and notes on web development."
      path="/"
      jsonLd={jsonLd}
    >
      <section class="mx-auto flex min-h-[80svh] w-full max-w-7xl flex-col justify-center px-4 sm:px-8">
        <h1 class="sr-only">Projects by Oscar Castaneda</h1>
        <ProjectList />
      </section>
    </Layout>
  );
}
