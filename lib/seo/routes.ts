import type { CaseStudy, Industry, Insight, Solution } from "../../types/content";

import { getSiteUrl } from "./metadata";

type SitemapInput = {
  solutions: Solution[];
  industries: Industry[];
  caseStudies: CaseStudy[];
  insights: Insight[];
};

const NON_INDEXED_PATHS = new Set(["/system-preview"]);

function buildAbsoluteUrl(pathname: string) {
  return `${getSiteUrl()}${pathname === "/" ? "" : pathname}`;
}

function filterPublicPathnames(pathnames: string[]) {
  return pathnames.filter((pathname) => !NON_INDEXED_PATHS.has(pathname));
}

export function buildSitemapEntries({
  solutions,
  industries,
  caseStudies,
  insights,
}: SitemapInput) {
  const staticRoutes = filterPublicPathnames([
    "/",
    "/solutions",
    "/industries",
    "/case-studies",
    "/methodology",
    "/security",
    "/about",
    "/insights",
    "/book",
    "/contact",
    "/privacy",
    "/terms",
  ]);

  return [
    ...staticRoutes.map((pathname) => ({
      url: buildAbsoluteUrl(pathname),
      lastModified: new Date().toISOString(),
    })),
    ...solutions.map((entry) => ({
      url: buildAbsoluteUrl(`/solutions/${entry.slug}`),
      lastModified: new Date().toISOString(),
    })),
    ...industries.map((entry) => ({
      url: buildAbsoluteUrl(`/industries/${entry.slug}`),
      lastModified: new Date().toISOString(),
    })),
    ...caseStudies.map((entry) => ({
      url: buildAbsoluteUrl(`/case-studies/${entry.slug}`),
      lastModified: new Date().toISOString(),
    })),
    ...insights.map((entry) => ({
      url: buildAbsoluteUrl(`/insights/${entry.slug}`),
      lastModified: entry.publishedAt,
    })),
  ];
}

export function buildRobotsRules() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
