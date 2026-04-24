import { Card } from "@/components/ui/card";

type GovernanceItem = {
  titleZh: string;
};

type GovernanceGridProps = {
  items: GovernanceItem[];
};

export function GovernanceGrid({ items }: GovernanceGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card key={item.titleZh} className="p-6">
          <h2 className="text-lg font-medium text-[var(--portal-color-text-primary)]">{item.titleZh}</h2>
        </Card>
      ))}
    </div>
  );
}

