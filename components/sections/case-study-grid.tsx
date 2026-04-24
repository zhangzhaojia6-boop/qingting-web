import type { CaseStudy } from "@/types/content";

import { Button } from "@/components/ui/button";

type CaseStudyGridProps = {
  items: CaseStudy[];
};

export function CaseStudyGrid({ items }: CaseStudyGridProps) {
  return (
    <div className="case-study-board">
      <div className="case-card-grid">
        {items.map((item) => (
          <article key={item.slug} className="case-card">
            <a
              href={`/case-studies/${item.slug}`}
              className="case-card__link"
              aria-label={`查看${item.clientLabel}案例`}
            >
              <img src={item.coverImage} alt="" className="case-card__image" />
              <div className="case-card__body">
                <p className="case-card__eyebrow">{item.industry}</p>
                <h2 className="case-card__title">{item.clientLabel}</h2>
                <div className="case-card__metrics">
                  {item.results.slice(0, 2).map((result) => (
                    <span key={result}>{result}</span>
                  ))}
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>
      <div className="case-study-board__more">
        <Button href="/case-studies" variant="secondary">
          查看更多案例
        </Button>
      </div>
    </div>
  );
}
