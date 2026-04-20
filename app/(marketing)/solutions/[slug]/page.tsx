import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSolutionBySlug } from "@/lib/content/solutions";
import { Card } from "@/components/ui/card";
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
    description: solution.summary,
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
      <PageHero
        eyebrow="Solution Detail"
        title={solution.titleZh}
        description={solution.summary}
      />
      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="p-6">
            <h2 className="text-lg font-medium text-white">典型痛点</h2>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-white/70">
              {solution.painPoints.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h2 className="text-lg font-medium text-white">预期结果</h2>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-white/70">
              {solution.outcomes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h2 className="text-lg font-medium text-white">接入能力</h2>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-white/70">
              {solution.integrations.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>
      <CtaBanner
        title={solution.ctaLabel}
        description="把这个方案映射到你的团队流程里，关键是先明确边界、权限和结果指标。"
        primaryHref="/book"
        primaryLabel="免费咨询"
        secondaryHref="/contact"
        secondaryLabel="联系我们"
      />
    </>
  );
}
