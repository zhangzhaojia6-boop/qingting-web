import { solutions } from "../../content/solutions";

export function getAllSolutions() {
  return solutions;
}

export function getFeaturedSolutions() {
  return solutions.filter((entry) => entry.featured);
}

export function getSolutionBySlug(slug: string) {
  return solutions.find((entry) => entry.slug === slug) ?? null;
}
