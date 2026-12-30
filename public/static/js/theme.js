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
  const switcher = document.querySelector("#theme-switcher");

  meta.content = theme === "system" ? "light dark" : theme;

  if (switcher) {
    switcher.querySelector(`input[value="${theme}"]`).checked = true;
    switcher.hidden = false;
  }
}

function transitionTheme(theme) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!document.startViewTransition || reducedMotion) {
    applyTheme(theme);
    return;
  }

  const transition = document.startViewTransition(() => applyTheme(theme));
  transition.ready.catch(() => {});
}

applyTheme(readTheme());

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(readTheme());
});

document.addEventListener("change", (event) => {
  if (event.target.matches("#theme-switcher input")) {
    saveTheme(event.target.value);
    transitionTheme(event.target.value);
  }
});

window.addEventListener("storage", () => {
  applyTheme(readTheme());
});
