import type { Metadata } from "next";

import { CaseStudyGrid } from "@/components/sections/case-study-grid";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { getAllCaseStudies } from "@/lib/content/case-studies";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "案例库",
  description: "用匿名案例说明企业 AI 自动化如何缩短响应时间、降低人工工时并提升流程稳定性。",
  pathname: "/case-studies",
});

export default function CaseStudiesPage() {
  const cases = getAllCaseStudies();

  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="匿名案例库将证明交付能力，而不是只讲概念"
        description="案例区采用问题、方案、结果与治理结构，帮助访客快速建立信任。"
        actions={
          <>
            <Button href="/book">免费咨询</Button>
            <Button href="/solutions" variant="secondary">
              查看解决方案
            </Button>
          </>
        }
      />
      <section className="content-shell pb-20 md:pb-28">
        <CaseStudyGrid items={cases} />
      </section>
      <CtaBanner
        title="把你的业务流程也变成下一条可验证结果"
        description="案例页的价值不是讲故事，而是帮你判断哪些流程最适合成为第一批自动化试点。"
        primaryHref="/book"
        primaryLabel="预约流程诊断"
      />
    </>
  );
}
