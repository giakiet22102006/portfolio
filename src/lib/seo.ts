import { profile } from "@/data/profile";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return `https://${vercelPreview.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return "http://localhost:3000";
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
    sameAs: [profile.links.github, profile.links.linkedin],
  };
}
