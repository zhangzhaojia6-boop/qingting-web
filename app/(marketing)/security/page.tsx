import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { GovernanceGrid } from "@/components/sections/governance-grid";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { governancePillars, deploymentModes } from "@/content/security";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "安全合规",
  description: "权限、审批、日志、人机协同与部署边界，构成企业自动化可落地的治理基础。",
  pathname: "/security",
});

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security & Governance"
        title="企业采购需要的不只是自动化，更是治理与可审计"
        description="自动化流程进入企业环境之后，决定能否长期运行的不是炫技，而是权限、审批、日志与边界。"
      />
      <Section className="pt-0">
        <GovernanceGrid items={governancePillars} />
      </Section>
      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Deployment Modes
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            按业务边界选择部署方式，而不是一刀切
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {deploymentModes.map((item) => (
            <Card key={item.titleZh} className="p-6">
              <h3 className="text-lg font-medium text-white">{item.titleZh}</h3>
              <p className="mt-4 text-sm leading-7 text-white/68">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBanner
        title="把治理要求在试点阶段就定义清楚"
        description="如果你担心权限、审批、日志或部署方式，我们可以把这些约束先纳入试点方案，而不是上线后再补。"
        primaryHref="/contact"
        primaryLabel="讨论治理要求"
      />
    </>
  );
}
