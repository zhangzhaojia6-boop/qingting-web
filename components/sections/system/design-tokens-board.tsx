type DesignTokenItem = {
  token: string;
  value: string;
  usage: string;
};

type DesignTokensBoardProps = {
  items: readonly DesignTokenItem[];
};

export function DesignTokensBoard({ items }: DesignTokensBoardProps) {
  return (
    <article className="card-surface p-6 md:p-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold text-[var(--portal-color-text-primary)]">14 / Design Tokens</h2>
        <span className="text-xs uppercase tracking-[0.24em] text-[var(--portal-color-brand-primary)]">System</span>
      </div>
      <div className="grid gap-3">
        {items.map((item) => (
          <div key={item.token} className="rounded-xl border border-[var(--portal-color-border-subtle)] bg-white/86 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--portal-color-text-muted)]">{item.usage}</p>
            <p className="mt-2 font-mono text-sm text-[var(--portal-color-text-primary)]">{item.token}</p>
            <p className="mt-1 text-sm text-[var(--portal-color-text-muted)]">{item.value}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
