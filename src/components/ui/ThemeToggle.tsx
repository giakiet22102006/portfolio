"use client";

import { Moon, Sun } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useThemeMode } from "@/lib/theme";

export function ThemeToggle() {
  const { dict } = useLocale();
  const { theme, toggleTheme } = useThemeMode();

  const label =
    theme === "light"
      ? dict.nav.switchThemeToDark
      : dict.nav.switchThemeToLight;

  return (
    <button
      type="button"
      onClick={toggleTheme}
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
