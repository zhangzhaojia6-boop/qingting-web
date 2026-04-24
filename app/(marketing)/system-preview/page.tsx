import type { Metadata } from "next";

import { ComponentStatesBoard } from "@/components/sections/system/component-states-board";
import { DesignTokensBoard } from "@/components/sections/system/design-tokens-board";
import { MotionStoryboardBoard } from "@/components/sections/system/motion-storyboard-board";
import { ResponsiveBoard } from "@/components/sections/system/responsive-board";
import { SystemOverviewBoard } from "@/components/sections/system/system-overview-board";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import {
  componentStateItems,
  designTokenItems,
  motionStoryboardItems,
  responsiveItems,
  systemOverviewItems,
} from "@/content/system-preview";

export const metadata: Metadata = {
  title: "System Preview | 倾听网络",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SystemPreviewPage() {
  return (
    <>
      <PageHero eyebrow="System Preview" title="内部验收资产总览（14-18）" referenceModule="14" />
      <Section className="pt-0">
        <DesignTokensBoard items={designTokenItems} />
      </Section>
      <Section className="pt-0">
        <ComponentStatesBoard items={componentStateItems} />
      </Section>
      <Section className="pt-0">
        <MotionStoryboardBoard items={motionStoryboardItems} />
      </Section>
      <Section className="pt-0">
        <ResponsiveBoard items={responsiveItems} />
      </Section>
      <Section className="pt-0 pb-20 md:pb-28">
        <SystemOverviewBoard items={systemOverviewItems} />
      </Section>
    </>
  );
}
