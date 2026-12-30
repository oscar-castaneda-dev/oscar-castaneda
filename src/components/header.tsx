import { ThemeSwitcher } from "@/components/theme-switcher";

export function Header() {
  return (
    <header class="site-header">
      <div class="container site-header-content">
        <a class="site-name text-24" href="/">
          Oscar.
        </a>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
