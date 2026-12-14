"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

function applyThemeToDocument(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", theme);
  }
}

function readActiveTheme(): ThemeMode {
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

export function ThemeToggle() {
  const { dict } = useLocale();
  const theme = useSyncExternalStore(
    subscribeTheme,
    readActiveTheme,
    getServerTheme
  );

  const handleToggle = () => {
    const next: ThemeMode = theme === "light" ? "dark" : "light";
    applyThemeToDocument(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (error) {
      console.warn("[theme] Unable to persist theme preference:", error);
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const label =
    theme === "light"
      ? dict.nav.switchThemeToDark
      : dict.nav.switchThemeToLight;

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="interactive-link inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-hairline bg-surface/60 text-ink hover:border-hairline-strong hover:bg-elevated"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
}
