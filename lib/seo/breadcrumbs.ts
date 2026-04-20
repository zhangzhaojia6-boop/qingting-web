import type { BreadcrumbItem } from "../../types/seo";

import { getSiteUrl } from "./metadata";

export function buildBreadcrumbs(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${getSiteUrl()}${item.item === "/" ? "" : item.item}`,
    })),
  };
}
