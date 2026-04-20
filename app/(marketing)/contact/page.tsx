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
      <PageHero
        eyebrow="Contact"
        title="联系我们，讨论你们最先值得自动化的流程"
        description="联系页承担低门槛留资功能，帮助我们快速理解你当前的流程问题与目标。"
      />
      <Section className="pt-0" innerClassName="max-w-3xl">
        <ContactForm mode="contact" action="/api/contact" />
      </Section>
    </>
  );
}
