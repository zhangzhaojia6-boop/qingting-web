import type { Metadata } from "next";

import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { SolutionGrid } from "@/components/sections/solution-grid";
import { Button } from "@/components/ui/button";
import { getAllSolutions } from "@/lib/content/solutions";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "解决方案",
  description: "展示销售、客服、运营与管理场景的企业 AI 自动化解决方案。",
  pathname: "/solutions",
});

export default function SolutionsPage() {
  const solutions = getAllSolutions();

  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="按业务结果组织的 AI 自动化解决方案"
        description="围绕销售、客服、运营、财务和管理驾驶舱，展示可上线、可追踪、可治理的自动化能力。"
        actions={
          <>
            <Button href="/book">免费咨询</Button>
            <Button href="/case-studies" variant="secondary">
              查看案例
            </Button>
          </>
        }
      />
      <section className="content-shell pb-20 md:pb-28">
        <SolutionGrid items={solutions} />
      </section>
      <CtaBanner
        title="从一个 ROI 清晰的流程开始"
        description="如果你已经知道最耗时、最重复、最影响交付的节点，我们可以先把试点边界和自动化蓝图拆出来。"
        primaryHref="/book"
        primaryLabel="预约流程诊断"
      />
    </>
  );
}
