import { footerNavigation } from "@/content/navigation";
import { siteSettings } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10 text-sm text-white/60">
      <div className="content-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-base font-semibold text-white/90">{siteSettings.legalName}</p>
          <p>企业 AI 自动化与 Agent 工作流服务商</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {footerNavigation.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-white">
              {item.labelZh}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
