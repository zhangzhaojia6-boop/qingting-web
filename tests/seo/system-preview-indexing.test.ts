import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { footerNavigation, primaryNavigation } from "../../content/navigation";
import { buildSitemapEntries } from "../../lib/seo/routes";

const systemPreviewPath = resolve(process.cwd(), "app/(marketing)/system-preview/page.tsx");

assert.equal(existsSync(systemPreviewPath), true, "Expected /system-preview page to exist");

const systemPreviewSource = readFileSync(systemPreviewPath, "utf8");

assert.equal(
  systemPreviewSource.includes("index: false"),
  true,
  "Expected /system-preview metadata robots.index to be false",
);
assert.equal(
  systemPreviewSource.includes("follow: false"),
  true,
  "Expected /system-preview metadata robots.follow to be false",
);

const sitemapEntries = buildSitemapEntries({
  solutions: [],
  industries: [],
  caseStudies: [],
  insights: [],
}).map((entry) => entry.url);

assert.equal(
  sitemapEntries.some((url) => url.endsWith("/system-preview")),
  false,
  "Expected sitemap to exclude /system-preview",
);
assert.equal(
  primaryNavigation.some((item) => item.href === "/system-preview"),
  false,
  "Expected primary navigation to exclude /system-preview",
);
assert.equal(
  footerNavigation.some((item) => item.href === "/system-preview"),
  false,
  "Expected footer navigation to exclude /system-preview",
);
