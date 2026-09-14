export type ThemeMode = "dark" | "light";

const THEME_KEY = "karmaBumiTheme";

export function getTheme(): ThemeMode {
  const value = localStorage.getItem(THEME_KEY);
  if (value === "light" || value === "dark") return value;

  try {
    return JSON.parse(value ?? '"dark"') === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function applyTheme(theme: ThemeMode): void {
  document.documentElement.classList.toggle("light", theme === "light");
  localStorage.setItem(THEME_KEY, JSON.stringify(theme));
}

export function initializeTheme(): ThemeMode {
  const theme = getTheme();
  applyTheme(theme);
  return theme;
}
