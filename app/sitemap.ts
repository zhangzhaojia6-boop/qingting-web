import type { MetadataRoute } from "next";

import { caseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";
import { solutions } from "@/content/solutions";
import { buildSitemapEntries } from "@/lib/seo/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries({
    solutions,
    industries,
    caseStudies,
    insights,
  });
}

