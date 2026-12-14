"use client";

import { useSyncExternalStore } from "react";

export type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

export function applyThemeToDocument(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", theme);
  }
}

export function readActiveTheme(): ThemeMode {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerTheme(): ThemeMode {
  return "light";
}

function subscribeTheme(onStoreChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) {
      return;
    }
    const next: ThemeMode = event.newValue === "dark" ? "dark" : "light";
    applyThemeToDocument(next);
    onStoreChange();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

export function setThemeMode(next: ThemeMode) {
  applyThemeToDocument(next);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (error) {
    console.warn("[theme] Unable to persist theme preference:", error);
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function useThemeMode() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readActiveTheme,
    getServerTheme
  );

  const toggleTheme = () => {
    setThemeMode(theme === "light" ? "dark" : "light");
  };

  return { theme, setTheme: setThemeMode, toggleTheme };
}
