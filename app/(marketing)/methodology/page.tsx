import type { Metadata } from "next";

import { BrandWordmark } from "@/components/branding/brand-wordmark";
import { MethodologyFlowBoard } from "@/components/sections/methodology-flow-board";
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
            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-[var(--portal-color-text-primary)] md:text-7xl">
              Audit → Map → Automate → Govern → Scale
            </h1>
          </div>
          <div className="methodology-stage__signal">
            <div className="overflow-hidden rounded-2xl border border-[var(--portal-color-border-subtle)] bg-white/88 p-2">
              <img src="/reference/modules/12.png" alt="module 12" className="h-auto w-full rounded-xl" />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--portal-color-text-muted)]">
              What This Page Proves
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
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">Flow Board</p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
            五个阶段串联为可复制的交付流程
          </h2>
        </div>
        <MethodologyFlowBoard steps={methodologySteps} />
      </Section>

      <Section className="pt-0 pb-12 md:pb-16">
        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--accent)]">
              Deliverables
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
              每个阶段都要产出能被使用的东西
            </h2>
          </div>
          <div className="grid gap-4">
            {methodologyArtifacts.map((item) => (
              <div key={item.label} className="border-t border-[var(--portal-color-border-subtle)] py-5">
                <p className="text-lg font-medium text-[var(--portal-color-text-primary)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <Card className="rounded-[2rem] border-[var(--portal-color-border-subtle)] px-6 py-8 shadow-none md:px-10 md:py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
                Next Step
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
                先把第一个试点边界拆清楚
              </h2>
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
