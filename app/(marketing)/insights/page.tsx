import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { Card } from "@/components/ui/card";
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
        description="围绕企业自动化、治理、试点与规模化落地，逐步建立长期内容资产。"
      />
      <Section className="pt-0">
        <div className="grid gap-6">
          {insights.map((entry) => (
            <Card key={entry.slug} className="p-6">
              <p className="text-sm font-medium text-[var(--accent)]">{entry.publishedAt}</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">{entry.titleZh}</h2>
              <p className="mt-4 text-sm leading-7 text-white/68">{entry.excerpt}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-white/45">
                {entry.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
