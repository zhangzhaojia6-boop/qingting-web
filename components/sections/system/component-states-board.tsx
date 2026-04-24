type ComponentStateItem = {
  component: string;
  state: string;
  signal: string;
};

type ComponentStatesBoardProps = {
  items: readonly ComponentStateItem[];
};

export function ComponentStatesBoard({ items }: ComponentStatesBoardProps) {
  return (
    <article className="card-surface p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-[var(--portal-color-text-primary)]">15 / Component States</h2>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <div key={`${item.component}-${item.state}`} className="rounded-xl border border-[var(--portal-color-border-subtle)] bg-white/86 p-4">
            <p className="text-sm font-medium text-[var(--portal-color-text-primary)]">{item.component}</p>
            <p className="mt-1 text-sm text-[var(--portal-color-text-muted)]">{item.state}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--portal-color-brand-primary)]">
              {item.signal}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
