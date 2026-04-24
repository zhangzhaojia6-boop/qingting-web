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
        title="按问题-方案-结果-治理组织的 AI 自动化解决方案"
        referenceModule="05"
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
        primaryHref="/book"
        primaryLabel="预约流程诊断"
      />
    </>
  );
}
