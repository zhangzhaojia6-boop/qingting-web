import { Card } from "@/components/ui/card";

type ConversionFunnelItem = {
  id: string;
  stage: string;
  trigger: string;
  outcome: string;
};

type ConversionFunnelBoardProps = {
  items: readonly ConversionFunnelItem[];
};

export function ConversionFunnelBoard({ items }: ConversionFunnelBoardProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-4">
      {items.map((item) => (
        <Card key={item.id} className="h-full p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">{item.id}</p>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--portal-color-text-primary)]">{item.stage}</h3>
          <p className="mt-4 text-sm font-medium text-[var(--portal-color-text-muted)]">{item.trigger}</p>
          <p className="mt-2 text-base leading-7 text-[var(--portal-color-text-primary)]">{item.outcome}</p>
        </Card>
      ))}
    </div>
  );
}
