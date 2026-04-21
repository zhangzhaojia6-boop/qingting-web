import { BrandWordmark } from "@/components/branding/brand-wordmark";
import { getFeaturedCaseStudies } from "@/lib/content/case-studies";
import { getFeaturedSolutions } from "@/lib/content/solutions";
import { homeFaqs, homeMetrics, homePainPoints } from "@/content/home";
import { methodologySteps } from "@/content/methodology";
import { HeroFlowVisual } from "@/components/sections/hero-flow-visual";
import { siteSettings } from "@/content/site";
import { SeoJsonLd } from "@/components/layout/seo-json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CaseStudyGrid } from "@/components/sections/case-study-grid";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqList } from "@/components/sections/faq-list";
import { MetricGrid } from "@/components/sections/metric-grid";
import { MethodologyTimeline } from "@/components/sections/methodology-timeline";
import { Section } from "@/components/ui/section";
import { SolutionGrid } from "@/components/sections/solution-grid";
import { buildFaqJsonLd, buildOrganizationJsonLd } from "@/lib/seo/jsonld";

export default function HomePage() {
  const featuredSolutions = getFeaturedSolutions();
  const featuredCaseStudies = getFeaturedCaseStudies();
  const organizationJsonLd = buildOrganizationJsonLd(siteSettings);
  const faqJsonLd = buildFaqJsonLd(homeFaqs);

  return (
    <>
      <SeoJsonLd id="home-organization-jsonld" data={organizationJsonLd} />
      <SeoJsonLd id="home-faq-jsonld" data={faqJsonLd} />
      <section className="pb-18 pt-10 md:pb-24 md:pt-14">
        <div className="content-shell">
          <div className="hero-stage">
            <div className="hero-stage__copy">
              <Badge>Enterprise AI Automation</Badge>
              <BrandWordmark className="mt-8" size="lg" subtitle="AI WORKFLOW SYSTEMS" />
              <h1 className="hero-stage__title">{siteSettings.taglines.zh}</h1>
              <p className="hero-stage__description">
                为销售、客服、运营、财务与管理层构建可上线的 AI 自动化系统，从试点到规模化落地。
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button href={siteSettings.primaryCta.href}>{siteSettings.primaryCta.labelZh}</Button>
                <Button href={siteSettings.secondaryCta.href} variant="secondary">
                  {siteSettings.secondaryCta.labelZh}
                </Button>
              </div>
              <div className="hero-stage__rails">
                {featuredSolutions.map((item) => (
                  <div key={item.slug} className="hero-stage__rail">
                    <p className="hero-stage__rail-title">{item.titleZh}</p>
                    <p className="hero-stage__rail-copy">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-stage__visual">
              <HeroFlowVisual />
            </div>
          </div>
        </div>
      </section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Pain Points
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            先解决高成本、重复性强、跨系统断裂的流程问题
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {homePainPoints.map((item) => (
            <Card key={item} className="p-6">
              <p className="text-base leading-8 text-white/74">{item}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Outcomes
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            让流程优化结果可以被看见、被衡量、被复用
          </h2>
        </div>
        <MetricGrid items={homeMetrics} />
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Solutions
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            按业务结果组织的自动化解决方案矩阵
          </h2>
        </div>
        <SolutionGrid items={featuredSolutions} />
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Methodology
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Audit → Map → Automate → Govern → Scale
          </h2>
        </div>
        <MethodologyTimeline items={methodologySteps} />
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Case Studies
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            用匿名案例证明交付能力，而不是停留在概念层
          </h2>
        </div>
        <CaseStudyGrid items={featuredCaseStudies} />
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            先回答最常见的采购与落地问题
          </h2>
        </div>
        <FaqList items={homeFaqs} />
      </Section>

      <CtaBanner
        title="预约一次免费的 ROI 诊断"
        description="如果你已经知道团队里哪些流程最值得先做，我们可以从试点边界、系统连接和治理要求开始讨论。"
        primaryHref="/book"
        primaryLabel="免费咨询"
        secondaryHref="/contact"
        secondaryLabel="联系我们"
      />
    </>
  );
}
