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
        <h2 className="text-2xl font-semibold text-white">14 / Design Tokens</h2>
        <span className="text-xs uppercase tracking-[0.24em] text-[var(--portal-color-brand-primary)]">System</span>
      </div>
      <div className="grid gap-3">
        {items.map((item) => (
          <div key={item.token} className="rounded-xl border border-white/10 bg-white/3 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-white/55">{item.usage}</p>
            <p className="mt-2 font-mono text-sm text-white">{item.token}</p>
            <p className="mt-1 text-sm text-white/72">{item.value}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
