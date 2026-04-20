import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { getCaseStudyBySlug } from "@/lib/content/case-studies";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Card } from "@/components/ui/card";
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
      <PageHero
        eyebrow="Case Study Detail"
        title={entry.clientLabel}
        description={entry.challenge}
      />
      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="p-6">
            <h2 className="text-lg font-medium text-white">交付方案</h2>
            <p className="mt-4 text-sm leading-7 text-white/70">{entry.solution}</p>
          </Card>
          <Card className="p-6">
            <h2 className="text-lg font-medium text-white">结果指标</h2>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-white/70">
              {entry.results.map((result) => (
                <li key={result}>• {result}</li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h2 className="text-lg font-medium text-white">治理机制</h2>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-white/70">
              {entry.governance.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>
      <CtaBanner
        title="把类似流程映射到你的业务里"
        description="如果你的团队也有类似的高频重复节点，我们可以从一个试点流程开始验证结果。"
        primaryHref="/book"
        primaryLabel="预约免费咨询"
      />
    </>
  );
}
