import { ButtonLink } from "@/components/buttons/button-link";
import { ZoomableImage } from "@/components/images/zoomable-image";
import { Layout } from "@/components/layout/layout";

const images = [
  "/static/img/placeholder.svg",
  "/static/img/placeholder.svg",
  "/static/img/placeholder.svg",
];

export function FakeProjectPage() {
  return (
    <Layout
      title="Fake Project | Oscar Castaneda"
      description="A placeholder project by Oscar Castaneda."
      path="/fake-project"
    >
      <article class="grid lg:grid-cols-2 items-end xl:items-start gap-8 lg:gap-12 mx-auto xl:my-auto w-full max-w-7xl px-4 sm:px-8 pt-2 pb-8">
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
            <ButtonLink href="https://google.com" target="_blank">
              Visit website
            </ButtonLink>
          </div>
        </div>
        <div class="grid xl:grid-cols-2 gap-4 sm:gap-8 xl:gap-4">
          {images.map((image, index) => (
            <ZoomableImage
              id={`image-${index + 1}`}
              class="xl:nth-[3n+1]:col-span-2 w-full aspect-square sm:aspect-4/3 lg:aspect-square xl:nth-[3n+1]:aspect-4/3"
              src={image}
              alt={`Fake Project image ${index + 1}`}
              priority={index === 0}
            />
          ))}
        </div>
      </article>
    </Layout>
  );
}
