import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/sections/page-hero";
import { getIndustryBySlug } from "@/lib/content/industries";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/sections/cta-banner";

type IndustryDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: IndustryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return buildPageMetadata({
      title: "行业页面未找到",
      description: "请求的行业页面不存在。",
      pathname: `/industries/${slug}`,
    });
  }

  return buildPageMetadata({
    title: industry.titleZh,
    description: `${industry.titleZh} 自动化模板。`,
    pathname: `/industries/${slug}`,
  });
}

export default async function IndustryDetailPage({ params }: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return (
    <>
      <PageHero eyebrow="Industry Detail" title={industry.titleZh} />
      <CtaBanner
        title="讨论你的行业场景"
        primaryHref="/contact"
        primaryLabel="联系团队"
      />
    </>
  );
}
