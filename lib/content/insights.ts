import { insights } from "../../content/insights";

export function getAllInsights() {
  return insights;
}

export function getFeaturedInsights() {
  return insights.filter((entry) => entry.featured);
}

export function getInsightBySlug(slug: string) {
  return insights.find((entry) => entry.slug === slug) ?? null;
}
