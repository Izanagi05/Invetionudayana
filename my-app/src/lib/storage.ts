/**
 * Karma Bumi - Centralized Storage Persistence Layer
 * Provides safe JSON serialization, fallback values, error boundaries,
 * and unified storage keys.
 */

export const STORAGE_KEYS = {
  USER: "karma_earth_user",
  AUTH: "karma_earth_session",
  USERS_DB: "karma_earth_registered_users",
  CONFESSIONS: "karma_earth_confessions",
  REDEMPTIONS: "karma_earth_redemptions",
  REDEMPTION_SPINS: "karma_earth_spins",
  TREE_HISTORY: "karma_earth_tree_history",
  TREE_GROWTH_EVENT: "karma_earth_growth_event",
  THEME: "karma_bumi_theme",
  LEGACY_THEME: "karmaBumiTheme",
  NAVBAR_THEME: "karma-bumi-theme",
} as const;

export function getStoredItem<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`[Storage] Failed to read or parse key "${key}":`, error);
    return defaultValue;
  }
}

export function setStoredItem<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`[Storage] Failed to save key "${key}":`, error);
    return false;
  }
}

export function removeStoredItem(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`[Storage] Failed to remove key "${key}":`, error);
    return false;
  }
}
