import type { Metadata } from "next";

import { IndustryIconBoard } from "@/components/sections/industry-icon-board";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { getAllIndustries } from "@/lib/content/industries";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "行业模板",
  description: "围绕教育服务、制造业和专业服务等场景建立可扩展的行业自动化模板。",
  pathname: "/industries",
});

export default function IndustriesPage() {
  const industries = getAllIndustries();

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="行业模板将在第二阶段继续充实"
        referenceModule="09"
        actions={
          <Button href="/contact" variant="secondary">
            告诉我们你的行业场景
          </Button>
        }
      />
      <Section className="pt-0">
        <IndustryIconBoard items={industries} />
      </Section>
    </>
  );
}
