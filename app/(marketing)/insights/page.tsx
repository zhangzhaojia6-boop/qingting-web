import type { Metadata } from "next";

import { InsightListBoard } from "@/components/sections/insight-list-board";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { getAllInsights } from "@/lib/content/insights";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "洞察",
  description: "围绕企业自动化、治理与落地方法的文章与观点。",
  pathname: "/insights",
});

export default function InsightsPage() {
  const insights = getAllInsights();

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="内容与洞察将为 SEO 与品牌长期建设服务"
        referenceModule="10"
      />
      <Section className="pt-0">
        <InsightListBoard items={insights} />
      </Section>
    </>
  );
}
