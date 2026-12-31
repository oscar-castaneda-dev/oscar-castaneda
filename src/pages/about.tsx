import { Layout } from "@/components/layout/layout";

export function AboutPage() {
  return (
    <Layout
      title="About | Oscar Castaneda"
      description="About Oscar Castaneda, the person behind this site."
      path="/about"
    >
      <section class="mx-auto mt-auto w-full max-w-7xl space-y-6 px-4 sm:px-8 pt-2 pb-8">
        <h1 class="font-title font-bold uppercase text-6xl/[0.9] sm:text-7xl/[0.9] lg:text-8xl/[0.9] 2xl:text-9xl/[0.9]">
          About
        </h1>
        <p class="font-title font-bold uppercase text-pretty text-4xl/[0.95] sm:text-5xl/[0.95] lg:text-6xl/[0.95]">
          <span class="text-foreground/50">
            A placeholder introduction about who I am, what I do and how I got
            here. No project is too small, no idea too big.
          </span>{" "}
          Recent work includes web design and development for brands, studios
          and more. Let's talk about yours.
        </p>
      </section>
    </Layout>
  );
}
