import type { NavigationItem } from "../types/content";

export const primaryNavigation: NavigationItem[] = [
  { href: "/solutions", labelZh: "解决方案", labelEn: "Solutions", featured: true },
  { href: "/case-studies", labelZh: "案例", labelEn: "Case Studies", featured: true },
  { href: "/methodology", labelZh: "方法论", labelEn: "Methodology" },
  { href: "/security", labelZh: "安全合规", labelEn: "Security" },
  { href: "/insights", labelZh: "洞察", labelEn: "Insights" },
];

export const footerNavigation: NavigationItem[] = [
  { href: "/about", labelZh: "关于我们", labelEn: "About" },
  { href: "/contact", labelZh: "联系我们", labelEn: "Contact" },
  { href: "/privacy", labelZh: "隐私政策", labelEn: "Privacy" },
  { href: "/terms", labelZh: "服务条款", labelEn: "Terms" },
];
