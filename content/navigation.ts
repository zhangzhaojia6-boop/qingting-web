import type { NavigationItem } from "../types/content";

const INTERNAL_ONLY_HREFS = new Set(["/system-preview"]);

function filterPublicNavigation(items: NavigationItem[]) {
  return items.filter((item) => !INTERNAL_ONLY_HREFS.has(item.href));
}

export const primaryNavigation: NavigationItem[] = filterPublicNavigation([
  { href: "/solutions", labelZh: "解决方案", labelEn: "Solutions", featured: true },
  { href: "/case-studies", labelZh: "案例", labelEn: "Case Studies", featured: true },
  { href: "/methodology", labelZh: "方法论", labelEn: "Methodology" },
  { href: "/security", labelZh: "安全合规", labelEn: "Security" },
  { href: "/insights", labelZh: "洞察", labelEn: "Insights" },
]);

export const footerNavigation: NavigationItem[] = filterPublicNavigation([
  { href: "/about", labelZh: "关于我们", labelEn: "About" },
  { href: "/contact", labelZh: "联系我们", labelEn: "Contact" },
  { href: "/privacy", labelZh: "隐私政策", labelEn: "Privacy" },
  { href: "/terms", labelZh: "服务条款", labelEn: "Terms" },
]);
