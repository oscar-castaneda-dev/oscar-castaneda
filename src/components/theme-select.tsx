export function ThemeSelect() {
  return (
    <select
      id="theme-select"
      class="theme-select text-14"
      aria-label="Theme"
      autocomplete="off"
      hidden
    >
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
