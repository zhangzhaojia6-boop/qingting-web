type ResponsiveItem = {
  breakpoint: string;
  layout: string;
  container: string;
};

type ResponsiveBoardProps = {
  items: readonly ResponsiveItem[];
};

export function ResponsiveBoard({ items }: ResponsiveBoardProps) {
  return (
    <article className="card-surface p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-[var(--portal-color-text-primary)]">17 / Responsive Matrix</h2>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <div key={item.breakpoint} className="rounded-xl border border-[var(--portal-color-border-subtle)] bg-white/86 p-4">
            <p className="text-sm font-medium text-[var(--portal-color-text-primary)]">{item.breakpoint}</p>
            <p className="mt-1 text-sm text-[var(--portal-color-text-muted)]">{item.layout}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--portal-color-brand-primary)]">
              {item.container}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
