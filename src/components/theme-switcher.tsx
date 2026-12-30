import { MonitorIcon } from "@/components/icons/monitor";
import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";

export function ThemeSwitcher() {
  return (
    <fieldset
      id="theme-switcher"
      class="theme-switcher"
      aria-label="Theme"
      hidden
    >
      <label class="theme-option" title="System">
        <input
          type="radio"
          name="theme"
          value="system"
          aria-label="System"
          autocomplete="off"
          checked
        />
        <MonitorIcon size={16} />
      </label>
      <label class="theme-option" title="Light">
        <input
          type="radio"
          name="theme"
          value="light"
          aria-label="Light"
          autocomplete="off"
        />
        <SunIcon size={16} />
      </label>
      <label class="theme-option" title="Dark">
        <input
          type="radio"
          name="theme"
          value="dark"
          aria-label="Dark"
          autocomplete="off"
        />
        <MoonIcon size={16} />
      </label>
    </fieldset>
  );
}
