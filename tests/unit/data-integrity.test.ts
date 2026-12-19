import { describe, expect, it } from "vitest";
import { en } from "@/data/locales/en";
import { vi } from "@/data/locales/vi";
import { milestones, profile, skillGroups } from "@/data/profile";
import { getProjectBySlug, projects } from "@/data/projects";
import { buildPersonJsonLd } from "@/lib/seo";
import {
  MilestoneSchema,
  ProfileSchema,
  ProjectCaseStudySchema,
  SkillGroupSchema,
} from "@/data/schema";

function collectKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      keys.push(...collectKeys(value as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

describe("Portfolio data integrity", () => {
  it("validates profile, milestones, skills, and projects against Zod schemas", () => {
    expect(() => ProfileSchema.parse(profile)).not.toThrow();
    expect(() => MilestoneSchema.array().parse(milestones)).not.toThrow();
    expect(() => SkillGroupSchema.array().parse(skillGroups)).not.toThrow();
    expect(() => ProjectCaseStudySchema.array().parse(projects)).not.toThrow();
  });

  it("exposes all 4 featured case studies with unique slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(slugs).toEqual([
      "travelvn",
      "vn-itjobs",
      "chemverse-vn",
      "antigravity-custom-theme-skill",
    ]);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(getProjectBySlug("travelvn")?.name).toBe("TravelVN (VN.TRAVEL)");
    expect(getProjectBySlug("chemverse-vn")?.name).toBe("ChemVerse VN");
    expect(getProjectBySlug("missing-slug")).toBeUndefined();
  });

  it("maintains exact key parity and non-empty values between VI and EN dictionaries", () => {
    const viKeys = collectKeys(vi as unknown as Record<string, unknown>);
    const enKeys = collectKeys(en as unknown as Record<string, unknown>);
    expect(viKeys).toEqual(enKeys);

    const checkNoEmDash = (value: unknown, path: string) => {
      if (typeof value === "string") {
        expect(value.trim().length, `${path} should be non-empty`).toBeGreaterThan(0);
        expect(value, `${path} must not contain em-dash`).not.toContain("—");
        expect(value, `${path} must not contain spaced en-dash`).not.toContain(" – ");
        return;
      }
      if (typeof value === "object" && value !== null) {
        for (const [k, v] of Object.entries(value)) {
          checkNoEmDash(v, `${path}.${k}`);
        }
      }
    };

    checkNoEmDash(vi, "vi");
    checkNoEmDash(en, "en");
    checkNoEmDash(profile, "profile");
    checkNoEmDash(skillGroups, "skillGroups");
    checkNoEmDash(milestones, "milestones");
    checkNoEmDash(projects, "projects");
  });

  it("exposes verified engineering metrics and real WebP previews for flagship web apps", () => {
    const travelvn = getProjectBySlug("travelvn");
    const vnitjobs = getProjectBySlug("vn-itjobs");
    const chemverse = getProjectBySlug("chemverse-vn");
    const antigravity = getProjectBySlug("antigravity-custom-theme-skill");

    expect(travelvn?.year).toBe("11/2026");
    expect(vnitjobs?.year).toBe("10/2026");
    expect(chemverse?.year).toBe("12/2026");
    expect(antigravity?.year).toBe("11/2026");
    expect(travelvn?.preview.image).toBe("/images/projects/travelvn.webp");
    expect(vnitjobs?.preview.image).toBe("/images/projects/vnitjobs.webp");
    expect(chemverse?.preview.image).toBe("/images/projects/chemverse.webp");
    expect(antigravity?.preview.image).toBe("/images/projects/antigravity-theme.webp");
    expect(travelvn?.links.repo).toBe("https://github.com/giakietdev/TravelVN");
    expect(vnitjobs?.links.repo).toBe("https://github.com/giakietdev/tuyen-dung-IT");
    expect(chemverse?.links.repo).toBe("https://github.com/giakietdev/ChemVerseVN");
    expect(vnitjobs?.stack).toContain("Express");
    expect(vnitjobs?.stack).toContain("MongoDB");
    expect(vnitjobs?.stack).not.toContain("Next.js");
    expect(vnitjobs?.metrics.some((m) => m.value.includes("754"))).toBe(true);
    expect(vnitjobs?.metrics.some((m) => m.value.includes("1–5 ms"))).toBe(true);
    expect(travelvn?.metrics.some((m) => m.value.includes("280+"))).toBe(true);
    expect(chemverse?.metrics.some((m) => m.value.includes("120"))).toBe(true);
    expect(antigravity?.githubRepo?.fallbackStars).toBe(77);
    expect(vi.hero.verificationValue).toBe("1,100+ Automated Tests");
    expect(en.hero.verificationValue).toBe("1,100+ Automated Tests");
    expect(vi.meta.description.length).toBeLessThanOrEqual(155);
    expect(en.meta.description.length).toBeLessThanOrEqual(155);
    expect(profile.links.linkedin).toBe("https://www.linkedin.com/in/giakietdev");
    expect(buildPersonJsonLd().sameAs).toEqual([
      profile.links.github,
      profile.links.linkedin,
    ]);
  });

  it("validates kinetic hero accents, marquee proof parity, and Daylight preset label", () => {
    expect(vi.hero.headlineAccents).toHaveLength(3);
    expect(en.hero.headlineAccents).toHaveLength(3);
    expect(vi.hero.headlineAccents[0]).toBe(vi.hero.headlineAccent);
    expect(en.hero.headlineAccents[0]).toBe(en.hero.headlineAccent);
    expect(vi.hero.headlineAccents[0]).toBe("sắc nét");
    expect(en.hero.headlineAccents[0]).toBe("crisp web software");

    expect(vi.marquee.proofItems).toHaveLength(7);
    expect(en.marquee.proofItems).toHaveLength(7);
    expect(vi.marquee.proofItems.length).toBe(en.marquee.proofItems.length);
    expect(vi.marquee.pauseLabel).not.toBe(vi.marquee.resumeLabel);
    expect(en.marquee.pauseLabel).not.toBe(en.marquee.resumeLabel);

    expect(vi.craft.themePreview.presetEditorial).toBe("Porcelain Daylight");
    expect(en.craft.themePreview.presetEditorial).toBe("Porcelain Daylight");

    const serialized = JSON.stringify({ vi, en, profile, skillGroups, milestones, projects });
    expect(serialized).not.toContain("giakiet22102006");
  });
});
