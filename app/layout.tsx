import type { Metadata } from "next";
import { ReactNode } from "react";

import { buildPageMetadata } from "@/lib/seo/metadata";

import "./globals.css";

export const metadata: Metadata = buildPageMetadata({
  title: "企业 AI 自动化门户",
  description:
    "为销售、客服、运营、财务与管理层构建可上线的 AI 自动化系统，从试点到规模化落地。",
  pathname: "/",
});

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-CN">
      <body className="page-grid">{children}</body>
    </html>
  );
}
