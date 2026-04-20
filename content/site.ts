import type { SiteSettings } from "../types/content";

export const siteSettings: SiteSettings = {
  name: "倾听网络",
  legalName: "倾听网络科技服务有限公司",
  taglines: {
    zh: "把重复工作，变成会交付结果的 AI 业务流程。",
    en: "Turn repetitive work into AI business workflows that deliver outcomes.",
  },
  primaryCta: {
    href: "/book",
    labelZh: "免费咨询",
    labelEn: "Book Consultation",
    featured: true,
  },
  secondaryCta: {
    href: "/solutions",
    labelZh: "查看解决方案",
    labelEn: "View Solutions",
  },
  contactEmail: "hello@example.com",
};
