import { Card } from "@/components/ui/card";

type InfoArchitectureItem = {
  id: string;
  title: string;
  rails: readonly string[];
};

type InfoArchitectureBoardProps = {
  items: readonly InfoArchitectureItem[];
};

export function InfoArchitectureBoard({ items }: InfoArchitectureBoardProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {items.map((item) => (
        <Card key={item.id} className="h-full p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">{item.id}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--portal-color-text-primary)]">{item.title}</h3>
          <ul className="mt-6 space-y-3 text-sm leading-7 text-[var(--portal-color-text-muted)]">
            {item.rails.map((rail) => (
              <li key={rail} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{rail}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
