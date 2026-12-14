import { en } from "@/data/locales/en";
import { vi } from "@/data/locales/vi";
import type { Dictionary, Locale } from "@/types/portfolio";

export const dictionaries: Record<Locale, Dictionary> = {
  vi,
  en,
};

export const DEFAULT_LOCALE: Locale = "vi";

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
