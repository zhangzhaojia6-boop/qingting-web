import type { SeoInput } from "../../types/seo";

const defaultSiteUrl = "https://example.com";

function normalizePathname(pathname: string) {
  if (!pathname || pathname === "/") {
    return "";
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl;
}

export function buildPageMetadata({ title, description, pathname }: SeoInput) {
  const canonical = `${getSiteUrl()}${normalizePathname(pathname)}`;

  return {
    metadataBase: new URL(getSiteUrl()),
    title: `${title} | 倾听网络`,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "倾听网络",
      locale: "zh_CN",
      type: "website" as const,
    },
  };
}
