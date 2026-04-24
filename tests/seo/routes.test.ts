import assert from "node:assert/strict";

import { caseStudies } from "../../content/case-studies";
import { industries } from "../../content/industries";
import { insights } from "../../content/insights";
import { solutions } from "../../content/solutions";
import { buildRobotsRules, buildSitemapEntries } from "../../lib/seo/routes";

const sitemapEntries = buildSitemapEntries({
  solutions,
  industries,
  caseStudies,
  insights,
});

assert.equal(
  sitemapEntries.some((entry) => entry.url === "https://example.com/solutions/sales-automation"),
  true,
  "Expected solutions detail URLs in sitemap",
);
assert.equal(
  sitemapEntries.some((entry) => entry.url === "https://example.com/case-studies/education-service-ops"),
  true,
  "Expected case study detail URLs in sitemap",
);
assert.equal(
  sitemapEntries.some((entry) => entry.url === "https://example.com/insights/agent-governance-basics"),
  true,
  "Expected insight detail URLs in sitemap",
);

const robotsRules = buildRobotsRules();
assert.equal(robotsRules.rules[0]?.userAgent, "*", "Expected default robots user agent");
assert.equal(robotsRules.sitemap, "https://example.com/sitemap.xml", "Expected sitemap URL in robots rules");
