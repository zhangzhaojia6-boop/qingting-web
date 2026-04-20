import { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
};

export function PageHero({ eyebrow, title, description, actions }: PageHeroProps) {
  return (
    <Section>
      <Card className="overflow-hidden px-6 py-10 md:px-10 md:py-14">
        <Badge>{eyebrow}</Badge>
        <div className="mt-4 max-w-4xl space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">{title}</h1>
          <p className="max-w-3xl text-lg leading-8 text-white/72 md:text-xl">{description}</p>
          {actions ? <div className="flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
        </div>
      </Card>
    </Section>
  );
}

