import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
        description="首版先建立行业目录结构和样式，后续扩展更深的行业解决方案内容。"
        actions={
          <Button href="/contact" variant="secondary">
            告诉我们你的行业场景
          </Button>
        }
      />
      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-3">
          {industries.map((item) => (
            <Card key={item.slug} className="p-6">
              <p className="text-sm font-medium text-[var(--accent)]">{item.titleZh}</p>
              <h2 className="mt-4 text-xl font-semibold text-white">{item.titleEn}</h2>
              <p className="mt-4 text-sm leading-7 text-white/68">{item.summary}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
