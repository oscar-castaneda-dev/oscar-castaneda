import { ThemeSwitcher } from "@/components/layout/theme-switcher";

export function Header() {
  return (
    <header class="py-6">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a
          class="text-2xl font-bold underline-offset-4 hover:underline"
          href="/"
        >
          Oscar.
        </a>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
