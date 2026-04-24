type SystemOverviewItem = {
  moduleId: string;
  title: string;
  route: string;
  status: string;
};

type SystemOverviewBoardProps = {
  items: readonly SystemOverviewItem[];
};

export function SystemOverviewBoard({ items }: SystemOverviewBoardProps) {
  return (
    <article className="card-surface p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-[var(--portal-color-text-primary)]">18 / System Overview</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.moduleId} className="rounded-xl border border-[var(--portal-color-border-subtle)] bg-white/86 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--portal-color-brand-primary)]">
              Module {item.moduleId}
            </p>
            <p className="mt-2 text-base font-medium text-[var(--portal-color-text-primary)]">{item.title}</p>
            <p className="mt-1 text-sm text-[var(--portal-color-text-muted)]">{item.route}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--portal-color-text-muted)]">{item.status}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
