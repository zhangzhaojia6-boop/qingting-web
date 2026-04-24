import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "联系我们",
  description: "提交当前最想优化的流程问题，我们会帮助你判断试点边界与可行性。",
  pathname: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="联系我们，明确首个自动化试点流程" referenceModule="13" />
      <Section className="pt-0" innerClassName="max-w-3xl">
        <ContactForm mode="contact" action="/api/contact" />
      </Section>
    </>
  );
}
