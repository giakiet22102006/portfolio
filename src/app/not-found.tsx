"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

export default function NotFound() {
  const { dict } = useLocale();

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1160px] flex-col justify-center px-6 py-24 sm:px-10">
      <p className="text-meta-scale font-semibold text-ink-muted tabular-nums-strict">404</p>
      <h1 className="text-hero mt-3 max-w-[18ch] text-ink">
        {dict.notFound.title}
      </h1>
      <p className="text-body-scale mt-4 max-w-[52ch] text-ink-secondary">
        {dict.notFound.description}
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="interactive-link inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-meta-scale font-medium text-accent-ink hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>{dict.notFound.backHome}</span>
        </Link>
      </div>
    </section>
  );
}
