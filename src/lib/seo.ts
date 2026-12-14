import { profile } from "@/data/profile";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return "http://localhost:3000";
  }
  return raw.replace(/\/+$/, "");
}

export function buildPersonJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.handle,
    url: siteUrl,
    email: profile.links.emailMailto,
    jobTitle: "Frontend & Full-Stack Web Engineer",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Ho Chi Minh City University of Technology and Education (HCMUTE)",
    },
    sameAs: [profile.links.github],
  };
}
