import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { SolutionDetailBoard } from "@/components/sections/solution-detail-board";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSolutionBySlug } from "@/lib/content/solutions";
import { Section } from "@/components/ui/section";

type SolutionDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: SolutionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return buildPageMetadata({
      title: "解决方案未找到",
      description: "请求的解决方案不存在。",
      pathname: `/solutions/${slug}`,
    });
  }

  return buildPageMetadata({
    title: solution.titleZh,
    description: solution.problemSummary,
    pathname: `/solutions/${slug}`,
  });
}

export default async function SolutionDetailPage({ params }: SolutionDetailPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  return (
    <>
      <PageHero eyebrow="Solution Detail" title={solution.titleZh} referenceModule="06" />
      <Section className="pt-0">
        <SolutionDetailBoard
          problem={solution.problemSummary}
          approach={solution.approachSummary}
          outcomes={solution.outcomes}
          governance={solution.governanceControls}
          integrations={solution.integrations}
        />
      </Section>
      <CtaBanner
        title={solution.ctaLabel}
        primaryHref="/book"
        primaryLabel="免费咨询"
        secondaryHref="/contact"
        secondaryLabel="联系我们"
      />
    </>
  );
}
