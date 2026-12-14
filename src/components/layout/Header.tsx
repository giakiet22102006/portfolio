"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/data/profile";

export function Header() {
  const { dict } = useLocale();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {dict.nav.skipToContent}
      </a>
      <header
        className={`sticky top-0 z-40 h-16 w-full transition-[background-color,border-color] duration-150 ${
          scrolled
            ? "border-b border-hairline bg-canvas/95 backdrop-blur-md"
            : "border-b border-transparent bg-canvas/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-4 px-6 sm:px-10">
          <Link
            href="/"
            className="interactive-link flex shrink-0 items-baseline gap-2.5 whitespace-nowrap text-[18px] font-bold tracking-[-0.02em] text-ink hover:text-accent"
          >
            <span className="font-display">{profile.fullName}</span>
            <span className="hidden font-mono text-[13px] font-normal text-ink-muted xl:inline">
              {profile.handle}
            </span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">
            <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
              <Link
                href="/#work"
                className="interactive-link shrink-0 whitespace-nowrap text-meta-scale font-medium text-ink-secondary hover:text-ink"
              >
                {dict.nav.work}
              </Link>
              <Link
                href="/#craft"
                className="interactive-link shrink-0 whitespace-nowrap text-meta-scale font-medium text-ink-secondary hover:text-ink"
              >
                {dict.nav.craft}
              </Link>
              <Link
                href="/#journey"
                className="interactive-link shrink-0 whitespace-nowrap text-meta-scale font-medium text-ink-secondary hover:text-ink"
              >
                {dict.nav.journey}
              </Link>
              <Link
                href="/#contact"
                className="interactive-link shrink-0 whitespace-nowrap text-meta-scale font-medium text-ink-secondary hover:text-ink"
              >
                {dict.nav.contact}
              </Link>
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <CommandPalette />
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
