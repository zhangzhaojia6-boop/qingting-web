import { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  actions?: ReactNode;
  referenceModule?: string;
};

export function PageHero({ eyebrow, title, actions, referenceModule }: PageHeroProps) {
  return (
    <Section>
      <Card className="overflow-hidden px-6 py-8 md:px-10 md:py-10">
        <div className={referenceModule ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center" : "grid gap-6"}>
          <div>
            <Badge>{eyebrow}</Badge>
            <div className="mt-4 max-w-4xl space-y-5">
              <h1 className="text-4xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-6xl">{title}</h1>
              {actions ? <div className="flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
            </div>
          </div>
          {referenceModule ? (
            <div className="rounded-2xl border border-[var(--portal-color-border-subtle)] bg-white/84 p-3 shadow-[0_10px_32px_rgba(26,63,137,0.14)]">
              <img src={`/reference/modules/${referenceModule}.png`} alt={`module ${referenceModule}`} className="h-auto w-full rounded-xl" />
            </div>
          ) : null}
        </div>
      </Card>
    </Section>
  );
}

