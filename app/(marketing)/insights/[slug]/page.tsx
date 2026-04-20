import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/sections/page-hero";
import { SimpleRichText } from "@/components/sections/simple-rich-text";
import { getInsightBySlug } from "@/lib/content/insights";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/ui/section";

type InsightDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: InsightDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    return buildPageMetadata({
      title: "文章未找到",
      description: "请求的文章不存在。",
      pathname: `/insights/${slug}`,
    });
  }

  return buildPageMetadata({
    title: insight.titleZh,
    description: insight.excerpt,
    pathname: `/insights/${slug}`,
  });
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    notFound();
  }

  return (
    <>
      <PageHero eyebrow="Insight Detail" title={insight.titleZh} description={insight.excerpt} />
      <Section className="pt-0" innerClassName="max-w-3xl">
        <SimpleRichText paragraphs={insight.body} />
      </Section>
    </>
  );
}
