import { ButtonLink } from "@/components/buttons/button-link";
import { Layout } from "@/components/layout/layout";

export function NotFoundPage() {
  return (
    <Layout
      title="Page not found | Oscar Castaneda"
      description="The page you are looking for does not exist or has been moved."
    >
      <section class="m-auto w-full max-w-7xl space-y-6 px-4 sm:px-8 py-8">
        <h1 class="font-title font-bold uppercase text-6xl/[0.9] sm:text-7xl/[0.9] lg:text-8xl/[0.9] 2xl:text-9xl/[0.9]">
          <span class="block text-muted">404</span> Page not found
        </h1>
        <p class="text-pretty text-lg/normal">
          The page you are looking for does not exist or has been moved.
        </p>
        <ButtonLink href="/">Back to home</ButtonLink>
      </section>
    </Layout>
  );
}
