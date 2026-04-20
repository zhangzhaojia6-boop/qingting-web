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
  summary: string;
  painPoints: string[];
  outcomes: string[];
  capabilities: string[];
  integrations: string[];
  ctaLabel: string;
  featured: boolean;
};

export type Industry = {
  slug: string;
  titleZh: string;
  titleEn: string;
  summary: string;
  featured: boolean;
};

export type CaseStudy = {
  slug: string;
  clientLabel: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  governance: string[];
  techStack: string[];
  featured: boolean;
};

export type Insight = {
  slug: string;
  titleZh: string;
  titleEn: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
  featured: boolean;
  body: string[];
};

