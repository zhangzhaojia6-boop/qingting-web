import type { Solution } from "@/types/content";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type SolutionGridProps = {
  items: Solution[];
};

export function SolutionGrid({ items }: SolutionGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((item) => (
        <Card key={item.slug} className="flex h-full flex-col p-6">
          <p className="text-sm font-medium text-[var(--accent)]">{item.titleZh}</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">{item.titleEn}</h2>
          <p className="mt-4 text-sm leading-7 text-white/68">{item.summary}</p>
          <ul className="mt-6 space-y-2 text-sm text-white/74">
            {item.outcomes.map((outcome) => (
              <li key={outcome}>• {outcome}</li>
            ))}
          </ul>
          <div className="mt-6 pt-2">
            <Button href={`/solutions/${item.slug}`} variant="secondary">
              了解更多
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

