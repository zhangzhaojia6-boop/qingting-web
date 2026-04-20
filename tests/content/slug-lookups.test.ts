import assert from "node:assert/strict";

import { getFeaturedCaseStudies, getCaseStudyBySlug } from "../../lib/content/case-studies";
import { getFeaturedInsights, getInsightBySlug } from "../../lib/content/insights";
import { getFeaturedSolutions, getSolutionBySlug } from "../../lib/content/solutions";

const featuredSolutions = getFeaturedSolutions();
assert.equal(featuredSolutions.length > 0, true, "Expected featured solutions to exist");
assert.equal(
  featuredSolutions.some((entry) => entry.slug === "sales-automation"),
  true,
  "Expected sales-automation to be a featured solution",
);

const salesAutomation = getSolutionBySlug("sales-automation");
assert.equal(salesAutomation?.titleZh, "销售自动化", "Expected solution slug lookup to return content");
assert.equal(getSolutionBySlug("missing-solution"), null, "Expected missing solution slug to return null");

const featuredCaseStudies = getFeaturedCaseStudies();
assert.equal(featuredCaseStudies.length > 0, true, "Expected featured case studies to exist");

const educationCase = getCaseStudyBySlug("education-service-ops");
assert.equal(
  educationCase?.clientLabel,
  "某教育服务团队",
  "Expected case study slug lookup to return content",
);
assert.equal(getCaseStudyBySlug("missing-case"), null, "Expected missing case study slug to return null");

const featuredInsights = getFeaturedInsights();
assert.equal(featuredInsights.length > 0, true, "Expected featured insights to exist");

const insight = getInsightBySlug("agent-governance-basics");
assert.equal(
  insight?.titleZh,
  "企业 Agent 治理的起点，不是模型，而是流程",
  "Expected insight slug lookup to return content",
);
assert.equal(getInsightBySlug("missing-insight"), null, "Expected missing insight slug to return null");
