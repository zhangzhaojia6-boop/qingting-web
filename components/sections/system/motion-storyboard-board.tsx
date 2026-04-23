type MotionStoryboardItem = {
  sequence: string;
  trigger: string;
  durationMs: number;
  timing: string;
};

type MotionStoryboardBoardProps = {
  items: readonly MotionStoryboardItem[];
};

export function MotionStoryboardBoard({ items }: MotionStoryboardBoardProps) {
  return (
    <article className="card-surface p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-white">16 / Motion Storyboard</h2>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <div key={item.sequence} className="rounded-xl border border-white/10 bg-white/3 p-4">
            <p className="text-sm font-medium text-white">{item.sequence}</p>
            <p className="mt-1 text-sm text-white/72">
              trigger: {item.trigger} / duration: {item.durationMs}ms
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--portal-color-brand-primary)]">
              timing: {item.timing}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
