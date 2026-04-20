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
    description: industry.summary,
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
      <PageHero
        eyebrow="Industry Detail"
        title={industry.titleZh}
        description={`${industry.summary} 后续会继续补充该行业的典型流程、案例和治理要求。`}
      />
      <CtaBanner
        title="讨论你的行业场景"
        description="如果你所在行业有高频重复、跨系统断裂或报告滞后的问题，我们可以先一起拆试点边界。"
        primaryHref="/contact"
        primaryLabel="联系团队"
      />
    </>
  );
}
