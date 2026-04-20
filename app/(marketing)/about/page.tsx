import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { aboutDifferentiators, aboutPrinciples } from "@/content/company";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "关于我们",
  description: "关于倾听网络的能力边界、交付原则与方法论取向。",
  pathname: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="关于倾听网络"
        description="我们的目标不是把 AI 做得看起来很酷，而是把流程做得更高效、更稳定、更可复制。"
      />
      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {aboutDifferentiators.map((item) => (
            <Card key={item.title} className="p-6">
              <h2 className="text-lg font-medium text-white">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/68">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Principles
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            我们坚持的三条交付原则
          </h2>
        </div>
        <div className="grid gap-4">
          {aboutPrinciples.map((item) => (
            <Card key={item} className="p-6">
              <p className="text-base leading-8 text-white/72">{item}</p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBanner
        title="如果你更关心结果和落地，我们会更合适"
        description="无论你是想先做一个试点，还是想梳理更长期的方法论，我们都可以从最具体的流程问题开始。"
        primaryHref="/book"
        primaryLabel="预约沟通"
      />
    </>
  );
}
