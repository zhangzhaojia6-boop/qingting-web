import { Card } from "@/components/ui/card";

type InsightItem = {
  slug: string;
  titleZh: string;
  titleEn: string;
  publishedAt: string;
  tags: readonly string[];
  coverImage: string;
};

type InsightListBoardProps = {
  items: readonly InsightItem[];
};

export function InsightListBoard({ items }: InsightListBoardProps) {
  return (
    <div className="grid gap-6">
      {items.map((entry) => (
        <Card key={entry.slug} className="p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-start">
            <div className="rounded-2xl border border-[var(--portal-color-border-subtle)] bg-white/84 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Cover
              </p>
              <p className="mt-3 break-all text-xs leading-6 text-[var(--portal-color-text-muted)]">{entry.coverImage}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--accent)]">{entry.publishedAt}</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--portal-color-text-primary)]">{entry.titleZh}</h2>
              <p className="mt-2 text-sm uppercase tracking-[0.14em] text-[var(--portal-color-text-muted)]">{entry.titleEn}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-[var(--portal-color-text-muted)]">
                {entry.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
