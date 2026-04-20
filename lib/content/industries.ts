import { industries } from "../../content/industries";

export function getAllIndustries() {
  return industries;
}

export function getFeaturedIndustries() {
  return industries.filter((entry) => entry.featured);
}

export function getIndustryBySlug(slug: string) {
  return industries.find((entry) => entry.slug === slug) ?? null;
}
