/**
 * Karma Bumi - Centralized Theme Management
 * Supports "dark", "light", and "system" modes with real-time OS preference sync.
 */

import { useEffect, useState } from "react";
import { getStoredItem, setStoredItem, STORAGE_KEYS } from "./storage";

export type ThemeMode = "dark" | "light" | "system";

const THEME_CHANGE_EVENT = "karma_bumi_theme_change";

function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return true;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function getThemePreference(): ThemeMode {
  if (typeof window === "undefined") return "dark";

  // Check primary key first
  const primary = getStoredItem<ThemeMode | null>(STORAGE_KEYS.THEME, null);
  if (primary === "dark" || primary === "light" || primary === "system") {
    return primary;
  }

  // Check legacy keys for backward compatibility
  const legacy1 = window.localStorage.getItem(STORAGE_KEYS.NAVBAR_THEME);
  if (legacy1 === "light" || legacy1 === "dark") return legacy1;

  const legacy2 = window.localStorage.getItem(STORAGE_KEYS.LEGACY_THEME);
  try {
    const parsed = legacy2 ? JSON.parse(legacy2) : null;
    if (parsed === "light" || parsed === "dark") return parsed;
  } catch {
    // Ignore parse error
  }

  return "dark"; // Default to Dark Mode as per Design System
}

export function resolveEffectiveTheme(mode: ThemeMode): "dark" | "light" {
  if (mode === "system") {
    return getSystemPrefersDark() ? "dark" : "light";
  }
  return mode;
}

export function applyTheme(mode: ThemeMode): void {
  if (typeof document === "undefined") return;

  const effective = resolveEffectiveTheme(mode);
  const root = document.documentElement;

  root.classList.toggle("light", effective === "light");
  root.classList.toggle("dark", effective === "dark");
  root.setAttribute("data-theme", effective);

  // Sync to localStorage
  setStoredItem(STORAGE_KEYS.THEME, mode);
  // Keep legacy keys updated for any unrefactored component
  window.localStorage.setItem(STORAGE_KEYS.NAVBAR_THEME, effective);
  window.localStorage.setItem(STORAGE_KEYS.LEGACY_THEME, JSON.stringify(effective));

  // Dispatch custom event for cross-component sync
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: { mode, effective } }));
}

export function initializeTheme(): ThemeMode {
  const mode = getThemePreference();
  applyTheme(mode);

  // Setup system listener if supported
  if (typeof window !== "undefined" && window.matchMedia) {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      const current = getThemePreference();
      if (current === "system") {
        applyTheme("system");
      }
    };
    try {
      media.addEventListener("change", handler);
    } catch {
      media.addListener(handler);
    }
  }

  return mode;
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(() => getThemePreference());
  const [effectiveTheme, setEffectiveTheme] = useState<"dark" | "light">(() =>
    resolveEffectiveTheme(getThemePreference()),
  );

  useEffect(() => {
    const handleThemeChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ mode: ThemeMode; effective: "dark" | "light" }>;
      if (customEvent.detail) {
        setThemeState(customEvent.detail.mode);
        setEffectiveTheme(customEvent.detail.effective);
      }
    };

    window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, handleThemeChange);
  }, []);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    setEffectiveTheme(resolveEffectiveTheme(newTheme));
    applyTheme(newTheme);
  };

  const toggleTheme = () => {
    const next: ThemeMode = effectiveTheme === "dark" ? "light" : "dark";
    setTheme(next);
  };

  return { theme, effectiveTheme, setTheme, toggleTheme };
}
