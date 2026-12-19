"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { BrandMark } from "@/components/ui/BrandMark";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/data/profile";

export function Header() {
  const { dict } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const navItems = [
    { href: "/#work", label: dict.nav.work },
    { href: "/#craft", label: dict.nav.craft },
    { href: "/#journey", label: dict.nav.journey },
    { href: "/#contact", label: dict.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {dict.nav.skipToContent}
      </a>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 h-16 w-full transition-[background-color,border-color] duration-150 ${
          scrolled || mobileMenuOpen
            ? "border-b border-hairline bg-canvas/95 backdrop-blur-md"
            : "border-b border-transparent bg-canvas/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-10">
          <Link
            href="/"
            aria-label={profile.fullName}
            onClick={() => setMobileMenuOpen(false)}
            className="group interactive-link flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap text-[15.5px] font-bold tracking-[-0.02em] text-ink hover:text-accent sm:gap-2.5 sm:text-[17.5px]"
          >
            <BrandMark size={28} />
            <span className="flex items-baseline gap-2">
              <span className="font-display sm:hidden">{profile.shortName}</span>
              <span className="hidden font-display sm:inline">{profile.fullName}</span>
              <span className="hidden text-[13px] font-normal text-ink-muted xl:inline">
                {profile.handle}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="spring-control shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-meta-scale font-medium text-ink-secondary hover:bg-surface/80 hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <CommandPalette />
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-primary-nav"
                aria-label={mobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="spring-control inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface/60 text-ink hover:border-hairline-strong hover:bg-elevated lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>

        {mobileMenuOpen ? (
          <nav
            id="mobile-primary-nav"
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-16 border-b border-hairline bg-canvas px-4 py-3 shadow-md sm:px-10 lg:hidden"
          >
            <ul className="mx-auto flex max-w-[1160px] flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="interactive-link flex min-h-[44px] items-center rounded-xl px-3 text-meta-scale font-medium text-ink-secondary hover:bg-surface/80 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
