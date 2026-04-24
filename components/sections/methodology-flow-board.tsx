import { Card } from "@/components/ui/card";

type MethodologyStep = {
  id: string;
  title: string;
  objective: string;
  output: string;
};

type MethodologyFlowBoardProps = {
  steps: readonly MethodologyStep[];
};

export function MethodologyFlowBoard({ steps }: MethodologyFlowBoardProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {steps.map((step) => (
        <Card key={step.id} className="h-full p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">{step.id}</p>
          <h2 className="mt-3 text-lg font-semibold tracking-tight text-[var(--portal-color-text-primary)]">{step.title}</h2>
          <p className="mt-4 text-sm leading-7 text-[var(--portal-color-text-muted)]">{step.objective}</p>
          <p className="mt-4 border-t border-[var(--portal-color-border-subtle)] pt-4 text-xs uppercase tracking-[0.14em] text-[var(--portal-color-text-muted)]">
            {step.output}
          </p>
        </Card>
      ))}
    </div>
  );
}
