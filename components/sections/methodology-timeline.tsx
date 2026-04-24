type MethodologyStep = {
  title: string;
};

type MethodologyTimelineProps = {
  items: MethodologyStep[];
  variant?: "compact" | "editorial";
};

export function MethodologyTimeline({
  items,
  variant = "compact",
}: MethodologyTimelineProps) {
  if (variant === "editorial") {
    return (
      <div className="border-t border-[var(--portal-color-border-subtle)]">
        {items.map((step, index) => (
          <div
            key={step.title}
            className="border-b border-[var(--portal-color-border-subtle)] py-8 md:py-10"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--accent)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--portal-color-text-primary)] md:text-3xl">
                {step.title}
              </h2>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {items.map((step) => (
        <div key={step.title} className="border-t border-[var(--portal-color-border-subtle)] pt-4">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            {step.title}
          </p>
        </div>
      ))}
    </div>
  );
}
