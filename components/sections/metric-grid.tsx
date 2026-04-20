import { Card } from "@/components/ui/card";

type Metric = {
  value: string;
  label: string;
};

type MetricGridProps = {
  items: Metric[];
};

export function MetricGrid({ items }: MetricGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="p-6">
          <p className="text-4xl font-semibold tracking-tight text-white">{item.value}</p>
          <p className="mt-3 text-sm leading-7 text-white/64">{item.label}</p>
        </Card>
      ))}
    </div>
  );
}

