const themeKey = "theme";

function readTheme() {
  try {
    const theme = localStorage.getItem(themeKey);
    return theme === "light" || theme === "dark" ? theme : "system";
  } catch {
    return "system";
  }
}

function saveTheme(theme) {
  try {
    if (theme === "system") {
      localStorage.removeItem(themeKey);
    } else {
      localStorage.setItem(themeKey, theme);
    }
  } catch {
    return;
  }
}

function applyTheme(theme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const select = document.querySelector("#theme-select");

  meta.content = theme === "system" ? "light dark" : theme;

  if (select) {
    select.value = theme;
    select.hidden = false;
  }
}

applyTheme(readTheme());

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(readTheme());
});

document.addEventListener("change", (event) => {
  if (event.target.id === "theme-select") {
    saveTheme(event.target.value);
    applyTheme(event.target.value);
  }
});

window.addEventListener("storage", () => {
  applyTheme(readTheme());
});
