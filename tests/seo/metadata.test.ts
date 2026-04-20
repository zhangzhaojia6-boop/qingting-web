import assert from "node:assert/strict";

import { siteSettings } from "../../content/site";
import { buildBreadcrumbs } from "../../lib/seo/breadcrumbs";
import { buildOrganizationJsonLd, buildFaqJsonLd } from "../../lib/seo/jsonld";
import { buildPageMetadata } from "../../lib/seo/metadata";

const baseMetadata = buildPageMetadata({
  title: "解决方案",
  description: "展示企业 AI 自动化解决方案。",
  pathname: "/solutions",
});

assert.equal(baseMetadata.title, "解决方案 | 倾听网络", "Expected metadata title to include site name");
assert.equal(
  baseMetadata.alternates?.canonical,
  "https://example.com/solutions",
  "Expected canonical URL to be derived from site URL and pathname",
);

const breadcrumbs = buildBreadcrumbs([
  { name: "首页", item: "/" },
  { name: "解决方案", item: "/solutions" },
  { name: "销售自动化", item: "/solutions/sales-automation" },
]);

assert.equal(breadcrumbs.itemListElement.length, 3, "Expected breadcrumb entries");
assert.equal(
  breadcrumbs.itemListElement[2]?.item,
  "https://example.com/solutions/sales-automation",
  "Expected breadcrumb URLs to be absolute",
);

const organizationJsonLd = buildOrganizationJsonLd(siteSettings);
assert.equal(organizationJsonLd.name, siteSettings.legalName, "Expected organization JSON-LD name to match legal name");

const faqJsonLd = buildFaqJsonLd([
  {
    question: "需要多久可以上线？",
    answer: "通常先从一个边界清晰的流程试点开始。",
  },
]);

assert.equal(faqJsonLd.mainEntity.length, 1, "Expected FAQ JSON-LD entries");
assert.equal(
  faqJsonLd.mainEntity[0]?.acceptedAnswer.text,
  "通常先从一个边界清晰的流程试点开始。",
  "Expected FAQ answer to match source",
);
