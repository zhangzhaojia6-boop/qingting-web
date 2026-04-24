import { footerNavigation } from "@/content/navigation";
import { BrandWordmark } from "@/components/branding/brand-wordmark";
import { siteSettings } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--portal-color-border-subtle)] bg-white/65 py-10 text-sm text-[var(--portal-color-text-muted)]">
      <div className="content-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <BrandWordmark size="sm" subtitle="QINGTING NETWORK" />
          <p className="text-sm text-[var(--portal-color-text-primary)]">{siteSettings.legalName}</p>
          <p>企业 AI 自动化与 Agent 工作流服务商</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {footerNavigation.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-[var(--portal-color-brand-primary)]">
              {item.labelZh}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
