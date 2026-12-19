import type { z } from "zod";
import type {
  ArchitectureDecisionSchema,
  LocaleSchema,
  LocalizedTextSchema,
  MilestoneSchema,
  ProfileSchema,
  ProjectCaseStudySchema,
  ProjectMetricSchema,
  SkillGroupSchema,
} from "@/data/schema";

export type Locale = z.infer<typeof LocaleSchema>;
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;
export type ProjectMetric = z.infer<typeof ProjectMetricSchema>;
export type ArchitectureDecision = z.infer<typeof ArchitectureDecisionSchema>;
export type ProjectCaseStudy = z.infer<typeof ProjectCaseStudySchema>;
export type Milestone = z.infer<typeof MilestoneSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type Profile = z.infer<typeof ProfileSchema>;

export interface GitHubRepoStats {
  stars: number;
  forks: number;
  source: "live" | "fallback";
}

export interface GitHubPublicRepo {
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stars: number;
  isFork: boolean;
  updatedAt: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    work: string;
    craft: string;
    journey: string;
    contact: string;
    switchLangLabel: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    headline: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineAccents: [string, string, string];
    headlineSuffix: string;
    supporting: string;
    primaryCta: string;
    secondaryLink: string;
    availability: string;
    locationLabel: string;
    educationLabel: string;
    educationValue: string;
    verificationLabel: string;
    verificationValue: string;
    verificationNote: string;
    floatingMetricTests: string;
    floatingMetricLatency: string;
  };
  marquee: {
    sectionLabel: string;
    skillsLabel: string;
    proofLabel: string;
    pauseLabel: string;
    resumeLabel: string;
    proofItems: string[];
  };
  work: {
    heading: string;
    intro: string;
    readCaseStudy: string;
    liveSite: string;
    sourceCode: string;
    starsLabel: string;
    forksLabel: string;
    roleLabel: string;
    stackLabel: string;
  };
  moreGithub: {
    heading: string;
    intro: string;
    viewAll: string;
    forkBadge: string;
    noDescription: string;
    starsLabel: string;
    openRepoLabel: string;
  };
  craft: {
    heading: string;
    intro: string;
    frontendPrinciples: {
      performanceLabel: string;
      performanceDetail: string;
      accessibilityLabel: string;
      accessibilityDetail: string;
      motionLabel: string;
      motionDetail: string;
    };
    benchmark: {
      title: string;
      subtitle: string;
      collscanLabel: string;
      ixscanLabel: string;
      stageLabel: string;
      latencyLabel: string;
      docsLabel: string;
      collscanStage: string;
      ixscanStage: string;
      collscanLatency: string;
      ixscanLatency: string;
      collscanDocs: string;
      ixscanDocs: string;
      caption: string;
    };
    themePreview: {
      title: string;
      subtitle: string;
      badge: string;
      statusLine: string;
      presetMidnight: string;
      presetCosmic: string;
      presetEditorial: string;
    };
  };
  commandPalette: {
    triggerLabel: string;
    placeholder: string;
    emptyState: string;
    groupCaseStudies: string;
    groupNavigation: string;
    groupActions: string;
    actionCopyEmail: string;
    actionCopiedEmail: string;
    actionOpenGithub: string;
    actionOpenLinkedin: string;
    actionSwitchLang: string;
    actionToggleThemeToDark: string;
    actionToggleThemeToLight: string;
    hintNavigate: string;
    hintSelect: string;
    hintClose: string;
  };
  journey: {
    heading: string;
    intro: string;
  };
  contact: {
    heading: string;
    intro: string;
    copyEmail: string;
    copiedEmail: string;
    openMail: string;
    githubProfile: string;
    linkedinProfile: string;
    responseNote: string;
  };
  caseStudy: {
    backToWork: string;
    problemHeading: string;
    solutionHeading: string;
    engineeringHeading: string;
    decisionsHeading: string;
    rationaleLabel: string;
    tradeoffLabel: string;
    verifiedProofHeading: string;
    visitLive: string;
    inspectRepo: string;
    nextProject: string;
    roleLabel: string;
    yearLabel: string;
    stackLabel: string;
    readingProgressLabel: string;
  };
  footer: {
    builtWith: string;
    sourceNote: string;
    backToTop: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
}
