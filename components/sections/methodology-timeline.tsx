type MethodologyStep = {
  title: string;
  description: string;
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
      <div className="border-t border-white/10">
        {items.map((step, index) => (
          <div
            key={step.title}
            className="grid gap-5 border-b border-white/10 py-8 md:grid-cols-[140px_minmax(0,1fr)] md:gap-10 md:py-10"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--accent)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                {step.title}
              </h2>
            </div>
            <p className="max-w-3xl text-base leading-8 text-white/70 md:text-lg">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {items.map((step) => (
        <div key={step.title} className="border-t border-white/12 pt-4">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            {step.title}
          </p>
          <p className="mt-4 text-sm leading-7 text-white/68">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
