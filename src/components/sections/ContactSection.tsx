"use client";

import { ArrowUpRight, FolderGit2, Mail } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { profile } from "@/data/profile";

export function ContactSection() {
  const { locale, dict } = useLocale();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1160px] px-6 pb-20 pt-4 sm:px-10 lg:pb-24"
    >
      <MotionReveal>
        <div className="rounded-3xl border border-hairline bg-surface/65 p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 id="contact-heading" className="text-section-heading max-w-[26ch] text-ink">
                {dict.contact.heading}
              </h2>
              <p className="text-body-scale max-w-[54ch] text-ink-secondary">
                {dict.contact.intro}
              </p>
              <p className="text-meta-scale text-ink-muted">
                {dict.contact.responseNote}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-hairline bg-elevated p-5 shadow-xs sm:p-7 lg:col-span-5">
              <div className="space-y-1.5">
                <p className="whitespace-nowrap text-[clamp(0.84rem,3.85vw,1rem)] font-semibold leading-snug text-ink">
                  {profile.email}
                </p>
                <p className="text-meta-scale text-ink-muted">
                  {profile.location[locale]}
                </p>
              </div>

              <div className="space-y-4">
                <CopyEmailButton
                  email={profile.email}
                  label={dict.contact.copyEmail}
                  copiedLabel={dict.contact.copiedEmail}
                  variant="primary"
                />

                <div className="flex flex-col gap-2.5 border-t border-hairline pt-4">
                  <a
                    href={profile.links.emailMailto}
                    className="interactive-link inline-flex items-center justify-between text-meta-scale font-medium text-ink-secondary hover:text-ink"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>{dict.contact.openMail}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>

                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-link inline-flex items-center justify-between text-meta-scale font-medium text-ink-secondary hover:text-ink"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FolderGit2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>{dict.contact.githubProfile}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>

                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-link inline-flex items-center justify-between text-meta-scale font-medium text-ink-secondary hover:text-ink"
                  >
                    <span className="inline-flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                      <span>{dict.contact.linkedinProfile}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
