import type { Child } from "hono/jsx";

interface ButtonLinkProps {
  href: string;
  target?: "_blank";
  children: Child;
}

export function ButtonLink({ href, target, children }: ButtonLinkProps) {
  return (
    <a
      class="inline-block px-6 py-3 font-medium text-base/normal rounded-full bg-foreground hover:bg-foreground/85 text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground transition-colors duration-200"
      href={href}
      target={target}
    >
      {children}
    </a>
  );
}
