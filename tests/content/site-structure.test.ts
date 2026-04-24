import assert from "node:assert/strict";

import { footerNavigation, primaryNavigation } from "../../content/navigation";
import { siteSettings } from "../../content/site";
import { getFeaturedIndustries } from "../../lib/content/industries";

assert.equal(siteSettings.name, "倾听网络", "Expected site name to match brand");
assert.equal(siteSettings.primaryCta.href, "/book", "Expected primary CTA to point to /book");
assert.equal(primaryNavigation.length >= 5, true, "Expected primary navigation items");
assert.equal(
  primaryNavigation.some((item) => item.href === "/solutions"),
  true,
  "Expected solutions link in primary navigation",
);
assert.equal(
  footerNavigation.some((item) => item.href === "/privacy"),
  true,
  "Expected privacy link in footer navigation",
);
assert.equal(getFeaturedIndustries().length > 0, true, "Expected featured industries to exist");
