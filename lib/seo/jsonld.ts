import type { SiteSettings } from "../../types/content";
import type { FaqItem } from "../../types/seo";

import { getSiteUrl } from "./metadata";

export function buildOrganizationJsonLd(site: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    alternateName: site.name,
    url: getSiteUrl(),
    email: site.contactEmail,
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
