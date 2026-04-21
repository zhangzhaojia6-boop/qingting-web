import type { Metadata } from "next";

import { BrandWordmark } from "@/components/branding/brand-wordmark";
import { MethodologyTimeline } from "@/components/sections/methodology-timeline";
import { Button } from "@/components/ui/button";
import { methodologyArtifacts, methodologySteps } from "@/content/methodology";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "方法论",
  description: "从 Audit 到 Scale 的企业 AI 自动化交付方法论。",
  pathname: "/methodology",
});

export default function MethodologyPage() {
  return (
    <>
      <Section className="pb-12 md:pb-16">
        <div className="methodology-stage">
          <div className="methodology-stage__copy">
            <BrandWordmark size="md" subtitle="DELIVERY SYSTEM" />
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              Methodology
            </p>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
              Audit → Map → Automate → Govern → Scale
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72 md:text-xl">
              方法论不是为了看起来专业，而是为了让一个流程从试点走到规模化时，仍然可控、可追踪、可复制。
            </p>
          </div>
          <div className="methodology-stage__signal">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/42">
              What This Page Proves
            </p>
            <p className="text-sm leading-7 text-white/66">
              我们不是接一个项目做一个演示，而是在交付前就定义流程边界、系统关系、治理要求和扩展方式。
            </p>
            <div className="methodology-stage__rail">
              <span>Inputs</span>
              <strong>业务流程 / 系统关系 / 风险边界</strong>
            </div>
            <div className="methodology-stage__rail">
              <span>Controls</span>
              <strong>日志 / 审批 / 人机协同 / 权限</strong>
            </div>
            <div className="methodology-stage__rail">
              <span>Scale</span>
              <strong>从试点到规模化复制的标准交付路径</strong>
            </div>
          </div>
        </div>
      </Section>

      <Section className="pt-0 pb-12 md:pb-16">
        <MethodologyTimeline items={methodologySteps} variant="editorial" />
      </Section>

      <Section className="pt-0 pb-12 md:pb-16">
        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--accent)]">
              Deliverables
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              每个阶段都要产出能被使用的东西
            </h2>
          </div>
          <div className="grid gap-4">
            {methodologyArtifacts.map((item) => (
              <div key={item.label} className="border-t border-white/10 py-5">
                <p className="text-lg font-medium text-white">{item.label}</p>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/68">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <Card className="rounded-[2rem] border-white/8 px-6 py-8 shadow-none md:px-10 md:py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
                Next Step
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                先把第一个试点边界拆清楚
              </h2>
              <p className="text-base leading-8 text-white/70 md:text-lg">
                成熟的方法论并不意味着一开始做很多，而是先从一个 ROI 明确、可治理的流程开始。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/book">预约方法诊断</Button>
              <Button href="/contact" variant="secondary">
                讨论当前流程
              </Button>
            </div>
          </div>
        </Card>
      </Section>
    </>
  );
}
