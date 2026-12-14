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
      className="mx-auto max-w-[1160px] px-6 py-20 sm:px-10 lg:py-24"
    >
      <MotionReveal>
        <div className="border-t border-hairline pt-14 lg:pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 id="contact-heading" className="text-section-heading max-w-[26ch] text-ink">
                {dict.contact.heading}
              </h2>
              <p className="text-body-scale max-w-[56ch] text-ink-secondary">
                {dict.contact.intro}
              </p>
              <p className="text-meta-scale text-ink-muted">
                {dict.contact.responseNote}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-[10px] border border-hairline bg-surface p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-2">
                <p className="font-mono text-body-scale font-medium text-ink break-all">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
