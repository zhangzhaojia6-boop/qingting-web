import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBanner } from "@/components/sections/cta-banner";
import { CaseDetailBoard } from "@/components/sections/case-detail-board";
import { PageHero } from "@/components/sections/page-hero";
import { getCaseStudyBySlug } from "@/lib/content/case-studies";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/ui/section";

type CaseStudyDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: CaseStudyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCaseStudyBySlug(slug);

  if (!entry) {
    return buildPageMetadata({
      title: "案例未找到",
      description: "请求的案例不存在。",
      pathname: `/case-studies/${slug}`,
    });
  }

  return buildPageMetadata({
    title: entry.clientLabel,
    description: entry.challenge,
    pathname: `/case-studies/${slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailPageProps) {
  const { slug } = await params;
  const entry = getCaseStudyBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <>
      <PageHero eyebrow="Case Study Detail" title={entry.clientLabel} referenceModule="08" />
      <Section className="pt-0">
        <CaseDetailBoard
          challenge={entry.challenge}
          solution={entry.solution}
          results={entry.results}
          governance={entry.governance}
        />
      </Section>
      <CtaBanner
        title="把类似流程映射到你的业务里"
        primaryHref="/book"
        primaryLabel="预约免费咨询"
      />
    </>
  );
}
