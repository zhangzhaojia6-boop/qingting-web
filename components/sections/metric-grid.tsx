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
      {items.map((item, index) => (
        <div key={item.label} className="metric-band">
          <span className="metric-band__index">{String(index + 1).padStart(2, "0")}</span>
          <p className="metric-band__value">{item.value}</p>
          <p className="metric-band__label">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
