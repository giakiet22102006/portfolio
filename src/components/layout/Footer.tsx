"use client";

import { ArrowUp } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { profile } from "@/data/profile";

export function Footer() {
  const { dict } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline py-10">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="space-y-1 text-meta-scale text-ink-muted">
          <p className="font-medium text-ink-secondary">
            © <span className="tabular-nums-strict">{year}</span> {profile.fullName}
          </p>
          <p>{dict.footer.builtWith}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-meta-scale">
          <span className="hidden text-ink-muted lg:inline">
            {dict.footer.sourceNote}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link font-medium text-ink-secondary hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link font-medium text-ink-secondary hover:text-ink"
            >
              LinkedIn
            </a>
          </div>
          <a
            href="#top"
            className="interactive-link inline-flex items-center gap-1.5 font-medium text-ink-secondary hover:text-ink"
          >
            <span>{dict.footer.backToTop}</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
