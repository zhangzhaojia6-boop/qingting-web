import { BrandWordmark } from "@/components/branding/brand-wordmark";
import { getFeaturedCaseStudies } from "@/lib/content/case-studies";
import { getFeaturedSolutions } from "@/lib/content/solutions";
import {
  homeBoardModules,
  homeConversionFunnelItems,
  homeFaqs,
  homeHeroDevices,
  homeHeroSignals,
  homeInfoArchitectureItems,
  homeMetrics,
} from "@/content/home";
import { methodologySteps } from "@/content/methodology";
import { HeroFlowVisual } from "@/components/sections/hero-flow-visual";
import { InfoArchitectureBoard } from "@/components/sections/info-architecture-board";
import { ConversionFunnelBoard } from "@/components/sections/conversion-funnel-board";
import { siteSettings } from "@/content/site";
import { SeoJsonLd } from "@/components/layout/seo-json-ld";
import { Button } from "@/components/ui/button";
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
  const heroTitle = "制造业 AI 自动化门户";
  const heroSubtitle = "让工厂运营更智能，更高效，更可控";
  const heroRails = featuredSolutions.slice(0, 2);
  const [heroModule, architectureModule, funnelModule, responsiveModule] = homeBoardModules;

  return (
    <>
      <SeoJsonLd id="home-organization-jsonld" data={organizationJsonLd} />
      <SeoJsonLd id="home-faq-jsonld" data={faqJsonLd} />
      <section className="hero-cover pb-18 pt-8 md:pb-24 md:pt-12">
        <div className="content-shell">
          <div className="hero-stage">
            <div className="hero-stage__copy">
              <BrandWordmark size="sm" subtitle="ENTERPRISE AI AUTOMATION" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                {heroModule.id}/{responsiveModule.id} · {heroModule.title}
              </p>
              <h1 className="hero-stage__title">{heroTitle}</h1>
              <p className="hero-stage__description">{heroSubtitle}</p>
              <div className="hero-stage__actions flex flex-col gap-4 sm:flex-row">
                <Button href={siteSettings.primaryCta.href}>{siteSettings.primaryCta.labelZh}</Button>
                <Button href={siteSettings.secondaryCta.href} variant="secondary">
                  {siteSettings.secondaryCta.labelZh}
                </Button>
              </div>
              <nav className="hero-stage__rails" aria-label="精选方案">
                {heroRails.map((item, index) => (
                  <a key={item.slug} href={`/solutions/${item.slug}`} className="hero-stage__rail">
                    <span className="hero-stage__rail-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="hero-stage__rail-title">{item.titleZh}</span>
                  </a>
                ))}
              </nav>
            </div>
            <div className="hero-stage__visual">
              <HeroFlowVisual signals={homeHeroSignals} devices={homeHeroDevices} />
            </div>
          </div>
        </div>
      </section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            {architectureModule.id} · {architectureModule.title}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
            统一入口、流程引擎与经营看板的三层信息架构
          </h2>
        </div>
        <InfoArchitectureBoard items={homeInfoArchitectureItems} />
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            {funnelModule.id} · {funnelModule.title}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
            从识别到复盘的转化漏斗按阶段闭环
          </h2>
        </div>
        <ConversionFunnelBoard items={homeConversionFunnelItems} />
        <div className="mt-8">
          <MetricGrid items={homeMetrics} />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            Solutions
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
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
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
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
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
            用匿名案例证明交付能力，而不是停留在概念层
          </h2>
        </div>
        <CaseStudyGrid items={featuredCaseStudies} />
      </Section>

      <Section className="pt-0">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-4xl">
            先回答最常见的采购与落地问题
          </h2>
        </div>
        <FaqList items={homeFaqs} />
      </Section>

      <CtaBanner
        title="预约一次免费的 ROI 诊断"
        primaryHref="/book"
        primaryLabel="免费咨询"
        secondaryHref="/contact"
        secondaryLabel="联系我们"
      />
    </>
  );
}
