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
        title="案例以问题-方案-结果-治理四段式呈现交付能力"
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
        primaryHref="/book"
        primaryLabel="预约流程诊断"
      />
    </>
  );
}
