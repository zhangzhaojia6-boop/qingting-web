import { Card } from "@/components/ui/card";

type IndustryItem = {
  slug: string;
  titleZh: string;
  titleEn: string;
  iconKey: string;
};

type IndustryIconBoardProps = {
  items: readonly IndustryItem[];
};

const industryIconMap: Record<string, string> = {
  "graduation-cap": "EDU",
  factory: "MFG",
  briefcase: "PRO",
};

export function IndustryIconBoard({ items }: IndustryIconBoardProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {items.map((item) => (
        <Card key={item.slug} className="h-full p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--portal-color-border-subtle)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {industryIconMap[item.iconKey] ?? item.iconKey.slice(0, 3)}
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--portal-color-text-muted)]">{item.iconKey}</p>
          </div>
          <h2 className="mt-6 text-2xl font-semibold tracking-tight text-[var(--portal-color-text-primary)]">{item.titleZh}</h2>
          <p className="mt-2 text-sm uppercase tracking-[0.12em] text-[var(--portal-color-text-muted)]">{item.titleEn}</p>
        </Card>
      ))}
    </div>
  );
}
