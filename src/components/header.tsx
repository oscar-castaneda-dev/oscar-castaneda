import { ThemeSelect } from "@/components/theme-select";

export function Header() {
  return (
    <header class="site-header">
      <div class="container site-header-content">
        <a class="site-name text-24" href="/">
          Oscar.
        </a>
        <ThemeSelect />
      </div>
    </header>
  );
}
