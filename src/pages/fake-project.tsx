import { asset } from "@/assets";
import { Layout } from "@/components/layout/layout";

// Dummy data: it will come from the backend
const images = [
  "/static/img/placeholder.svg",
  "/static/img/placeholder.svg",
  "/static/img/placeholder.svg",
];

// Dummy page: it will come from the backend
export function FakeProjectPage() {
  return (
    <Layout
      title="Fake Project | Oscar Castaneda"
      description="A placeholder project by Oscar Castaneda."
      path="/fake-project"
    >
      <article class="grid lg:grid-cols-2 items-end gap-8 lg:gap-12 mx-auto w-full max-w-7xl px-4 sm:px-8 pt-2 pb-8">
        <div class="lg:sticky lg:bottom-8 space-y-6">
          <h1 class="font-title font-bold uppercase wrap-break-word text-6xl/[0.9] sm:text-7xl/[0.9] lg:text-8xl/[0.9] 2xl:text-9xl/[0.9]">
            Fake Project
          </h1>
          <div class="max-w-lg space-y-8">
            <p class="text-pretty text-lg/relaxed">
              A placeholder project, taken from concept and design through
              development and launch. This short description explains what it
              is, who it is for and the problem it solves.
            </p>
            <dl class="text-base/normal">
              <div class="grid grid-cols-[7rem_1fr] gap-4 py-3 border-t border-foreground/20">
                <dt class="text-foreground/65">Categories</dt>
                <dd>Web design, Development</dd>
              </div>
              <div class="grid grid-cols-[7rem_1fr] gap-4 py-3 border-y border-foreground/20">
                <dt class="text-foreground/65">Year</dt>
                <dd>2026</dd>
              </div>
            </dl>
            <a
              class="inline-block px-6 py-3 font-medium text-base/normal rounded-full bg-foreground text-background underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              href="https://example.com"
            >
              Visit website
            </a>
          </div>
        </div>
        <div class="grid gap-4 sm:gap-8">
          {images.map((image, index) => (
            <img
              class="w-full aspect-square sm:aspect-4/3 lg:aspect-square object-cover"
              src={asset(image)}
              alt=""
              width="1200"
              height="1200"
              loading={index === 0 ? "eager" : "lazy"}
              fetchpriority={index === 0 ? "high" : "auto"}
            />
          ))}
        </div>
      </article>
    </Layout>
  );
}
