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
      className="inline-flex h-9 items-center rounded-lg border border-hairline bg-surface/60 p-[2px]"
    >
      {OPTIONS.map((option) => {
        const isActive = locale === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-pressed={isActive}
            className={`spring-control h-full rounded-md px-2 text-[13px] font-medium sm:px-2.5 ${
              isActive
                ? "bg-elevated text-ink shadow-[0_1px_2px_rgba(9,9,11,0.08)]"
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
