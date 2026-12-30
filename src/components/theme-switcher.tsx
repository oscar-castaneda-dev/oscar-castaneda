import type { Child } from "hono/jsx";
import { MonitorIcon } from "@/components/icons/monitor";
import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";

interface ThemeOptionProps {
  value: string;
  label: string;
  checked?: boolean;
  children: Child;
}

function ThemeOption({ value, label, checked, children }: ThemeOptionProps) {
  return (
    <label
      class="relative -m-px grid size-8 place-items-center rounded-full border border-transparent text-foreground/65 hover:text-foreground has-checked:border-foreground/20 has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground"
      title={label}
    >
      <input
        class="absolute inset-0 size-full cursor-pointer opacity-0"
        type="radio"
        name="theme"
        value={value}
        aria-label={label}
        autocomplete="off"
        checked={checked}
      />
      {children}
    </label>
  );
}

export function ThemeSwitcher() {
  return (
    <fieldset
      id="theme-switcher"
      class="flex min-w-0 rounded-full border border-foreground/20"
      aria-label="Theme"
      hidden
    >
      <ThemeOption value="system" label="System" checked>
        <MonitorIcon size={16} />
      </ThemeOption>
      <ThemeOption value="light" label="Light">
        <SunIcon size={16} />
      </ThemeOption>
      <ThemeOption value="dark" label="Dark">
        <MoonIcon size={16} />
      </ThemeOption>
    </fieldset>
  );
}
