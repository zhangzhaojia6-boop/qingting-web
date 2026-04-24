import type { Solution } from "@/types/content";

import { Button } from "@/components/ui/button";

type SolutionGridProps = {
  items: Solution[];
};

export function SolutionGrid({ items }: SolutionGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((item) => (
        <article key={item.slug} className="solution-shell">
          <div className="solution-shell__top">
            <p className="solution-shell__eyebrow">{item.titleEn}</p>
          </div>
          <h2 className="solution-shell__title">{item.titleZh}</h2>
          <p className="solution-shell__summary">{item.problemSummary}</p>
          <p className="solution-shell__summary">{item.approachSummary}</p>
          <ul className="solution-shell__list">
            {item.outcomes.map((outcome) => (
              <li key={outcome}>
                <span className="solution-shell__bullet" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
          <div className="solution-shell__footer">
            <Button href={`/solutions/${item.slug}`} variant="secondary">
              了解更多
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
