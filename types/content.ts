export type LocalizedText = {
  zh: string;
  en: string;
};

export type NavigationItem = {
  href: string;
  labelZh: string;
  labelEn: string;
  featured?: boolean;
};

export type SiteSettings = {
  name: string;
  legalName: string;
  taglines: LocalizedText;
  primaryCta: NavigationItem;
  secondaryCta: NavigationItem;
  contactEmail: string;
};

export type Solution = {
  slug: string;
  titleZh: string;
  titleEn: string;
  problemSummary: string;
  approachSummary: string;
  outcomes: [string, string, string, ...string[]];
  governanceControls: [string, string, ...string[]];
  integrations: string[];
  ctaLabel: string;
  featured: boolean;
};

export type Industry = {
  slug: string;
  titleZh: string;
  titleEn: string;
  iconKey: string;
  featured: boolean;
};

export type CaseStudy = {
  slug: string;
  clientLabel: string;
  industry: string;
  coverImage: string;
  challenge: string;
  solution: string;
  results: [string, string, string, ...string[]];
  governance: [string, string, ...string[]];
  featured: boolean;
};

export type Insight = {
  slug: string;
  titleZh: string;
  titleEn: string;
  coverImage: string;
  publishedAt: string;
  tags: string[];
  featured: boolean;
  body: string[];
};
