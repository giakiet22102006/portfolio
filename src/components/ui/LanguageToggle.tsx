"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import type { Locale } from "@/types/portfolio";

const OPTIONS: { code: Locale; label: string }[] = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
];

export function LanguageToggle() {
  const { locale, setLocale, dict } = useLocale();

  return (
    <div
      role="group"
      aria-label={dict.nav.switchLangLabel}
      className="inline-flex h-9 items-center rounded-[6px] border border-hairline bg-surface/60 p-[2px]"
    >
      {OPTIONS.map((option) => {
        const isActive = locale === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-pressed={isActive}
            className={`interactive-link h-full rounded-[4px] px-2.5 font-mono text-[13px] font-medium ${
              isActive
                ? "bg-elevated text-ink shadow-[0_1px_1px_rgba(0,0,0,0.06)]"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
