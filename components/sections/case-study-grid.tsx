import type { CaseStudy } from "@/types/content";

import { Button } from "@/components/ui/button";

type CaseStudyGridProps = {
  items: CaseStudy[];
};

export function CaseStudyGrid({ items }: CaseStudyGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((item) => (
        <article key={item.slug} className="case-shell">
          <div className="case-shell__top">
            <p className="case-shell__eyebrow">{item.clientLabel}</p>
          </div>
          <h2 className="case-shell__title">{item.industry}</h2>
          <p className="case-shell__summary">{item.challenge}</p>
          <ul className="case-shell__list">
            {item.results.map((result) => (
              <li key={result}>
                <span className="case-shell__bullet" />
                <span>{result}</span>
              </li>
            ))}
          </ul>
          <div className="case-shell__footer">
            <Button href={`/case-studies/${item.slug}`} variant="secondary">
              查看案例
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
