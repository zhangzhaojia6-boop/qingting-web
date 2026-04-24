import { primaryNavigation } from "@/content/navigation";
import { BrandWordmark } from "@/components/branding/brand-wordmark";
import { siteSettings } from "@/content/site";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--portal-color-border-subtle)] bg-white/86 backdrop-blur-xl">
      <div className="content-shell flex items-center justify-between gap-6 py-4">
        <a className="transition-opacity hover:opacity-100" href="/" aria-label={siteSettings.legalName}>
          <BrandWordmark size="sm" />
        </a>
        <nav className="hidden items-center gap-6 text-sm text-[var(--portal-color-text-muted)] md:flex">
          {primaryNavigation.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-[var(--portal-color-brand-primary)]">
              {item.labelZh}
            </a>
          ))}
        </nav>
        <Button href={siteSettings.primaryCta.href} className="px-4 py-2">
          {siteSettings.primaryCta.labelZh}
        </Button>
      </div>
    </header>
  );
}
