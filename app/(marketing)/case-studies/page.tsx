import type { Metadata } from "next";

import { CaseStudyGrid } from "@/components/sections/case-study-grid";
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
      <section className="content-shell case-board pb-16 pt-14 md:pb-20 md:pt-18">
        <div className="case-board__heading">
          <p>07 案例页</p>
          <h1>真实客户的降本增效成果</h1>
          <span>用数据证明价值，用结果赢得信任</span>
        </div>
        <CaseStudyGrid items={cases} />
      </section>
    </>
  );
}
