import { z } from "zod";

export const LocaleSchema = z.enum(["vi", "en"]);

export const LocalizedTextSchema = z.object({
  vi: z.string().min(1),
  en: z.string().min(1),
});

export const ProjectMetricSchema = z.object({
  label: LocalizedTextSchema,
  value: z.string().min(1),
  context: LocalizedTextSchema,
  verified: z.boolean(),
});

export const ArchitectureDecisionSchema = z.object({
  title: LocalizedTextSchema,
  rationale: LocalizedTextSchema,
  tradeoff: LocalizedTextSchema,
});

export const ProjectCaseStudySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  year: z
    .string()
    .regex(
      /^(?:(?:0[1-9]|1[0-2])\/)?\d{4}(\s*[–-]\s*(?:(?:0[1-9]|1[0-2])\/)?(\d{4}|nay|present))?$/i
    ),
  category: LocalizedTextSchema,
  role: LocalizedTextSchema,
  tagline: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  problem: LocalizedTextSchema,
  solution: LocalizedTextSchema,
  engineeringFocus: z.array(LocalizedTextSchema).min(2),
  architectureDecisions: z.array(ArchitectureDecisionSchema).min(2),
  stack: z.array(z.string().min(1)).min(2),
  metrics: z.array(ProjectMetricSchema),
  links: z.object({
    live: z.string().url().optional(),
    repo: z.string().url().optional(),
  }),
  preview: z.object({
    image: z.string().min(1),
    alt: LocalizedTextSchema,
    aspect: z.enum(["16/10", "16/9"]),
  }),
  githubRepo: z
    .object({
      owner: z.string().min(1),
      repo: z.string().min(1),
      fallbackStars: z.number().int().nonnegative(),
      fallbackForks: z.number().int().nonnegative(),
    })
    .optional(),
});

export const MilestoneSchema = z.object({
  id: z.string().min(1),
  period: LocalizedTextSchema,
  title: LocalizedTextSchema,
  organization: z.string().min(1),
  description: LocalizedTextSchema,
});

export const SkillGroupSchema = z.object({
  id: z.string().min(1),
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  items: z.array(z.string().min(1)).min(2),
});

export const ProfileSchema = z.object({
  fullName: z.string().min(1),
  shortName: z.string().min(1),
  handle: z.string().min(1),
  email: z.string().email(),
  location: LocalizedTextSchema,
  role: LocalizedTextSchema,
  university: LocalizedTextSchema,
  portrait: z.object({
    src: z.string().min(1),
    alt: LocalizedTextSchema,
    caption: LocalizedTextSchema,
  }),
  links: z.object({
    github: z.string().url(),
    linkedin: z.string().url(),
    emailMailto: z.string().startsWith("mailto:"),
  }),
});
