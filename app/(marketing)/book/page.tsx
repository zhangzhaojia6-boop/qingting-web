import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "预约诊断",
  description: "提交优先流程与团队规模，开始一次免费的 ROI 与自动化边界诊断。",
  pathname: "/book",
});

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book"
        title="预约一次免费的业务流程诊断"
        description="如果你已经知道哪个流程最值得先做，我们可以从 ROI、边界和治理要求开始拆解。"
      />
      <Section className="pt-0" innerClassName="max-w-3xl">
        <ContactForm mode="book" action="/api/book" />
      </Section>
    </>
  );
}
