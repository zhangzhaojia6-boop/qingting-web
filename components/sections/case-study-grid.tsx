import type { CaseStudy } from "@/types/content";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type CaseStudyGridProps = {
  items: CaseStudy[];
};

export function CaseStudyGrid({ items }: CaseStudyGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((item) => (
        <Card key={item.slug} className="flex h-full flex-col p-6">
          <p className="text-sm font-medium text-[var(--accent)]">{item.clientLabel}</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">{item.industry}</h2>
          <p className="mt-4 text-sm leading-7 text-white/68">{item.challenge}</p>
          <ul className="mt-6 space-y-2 text-sm text-white/74">
            {item.results.map((result) => (
              <li key={result}>• {result}</li>
            ))}
          </ul>
          <div className="mt-6 pt-2">
            <Button href={`/case-studies/${item.slug}`} variant="secondary">
              查看案例
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

