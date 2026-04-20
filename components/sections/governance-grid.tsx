import { Card } from "@/components/ui/card";

type GovernanceItem = {
  titleZh: string;
  description: string;
};

type GovernanceGridProps = {
  items: GovernanceItem[];
};

export function GovernanceGrid({ items }: GovernanceGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card key={item.titleZh} className="p-6">
          <h2 className="text-lg font-medium text-white">{item.titleZh}</h2>
          <p className="mt-4 text-sm leading-7 text-white/68">{item.description}</p>
        </Card>
      ))}
    </div>
  );
}

