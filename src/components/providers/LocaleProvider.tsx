"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { DEFAULT_LOCALE, getDictionary } from "@/data/locales";
import type { Dictionary, Locale } from "@/types/portfolio";

const LOCALE_STORAGE_KEY = "portfolio-locale";
const LOCALE_CHANGE_EVENT = "portfolio-locale-change";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  dict: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === "en" || stored === "vi" ? stored : DEFAULT_LOCALE;
  } catch (error) {
    console.warn("[locale] Unable to read saved locale preference:", error);
    return DEFAULT_LOCALE;
  }
}

function getServerLocale(): Locale {
  return DEFAULT_LOCALE;
}

function subscribeLocale(onStoreChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  // useSyncExternalStore avoids hydration mismatch and cascading useEffect renders in React 19.
  const locale = useSyncExternalStore(
    subscribeLocale,
    readStoredLocale,
    getServerLocale
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch (error) {
      console.warn("[locale] Unable to persist locale preference:", error);
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      dict: getDictionary(locale),
    }),
    [locale, setLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
