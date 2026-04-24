import { Card } from "@/components/ui/card";

type GovernancePillar = {
  titleZh: string;
  controls: readonly string[];
};

type SecurityGovernanceBoardProps = {
  pillars: readonly GovernancePillar[];
};

export function SecurityGovernanceBoard({ pillars }: SecurityGovernanceBoardProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {pillars.map((pillar, index) => (
        <Card key={pillar.titleZh} className="h-full p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[var(--portal-color-text-primary)]">{pillar.titleZh}</h2>
          <ul className="mt-5 space-y-2 text-sm leading-7 text-[var(--portal-color-text-muted)]">
            {pillar.controls.map((control) => (
              <li key={control} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{control}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
