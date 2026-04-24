import { Card } from "@/components/ui/card";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <Card key={item.question} className="p-6">
          <h3 className="text-lg font-medium text-[var(--portal-color-text-primary)]">{item.question}</h3>
          <p className="mt-3 text-sm leading-7 text-[var(--portal-color-text-muted)]">{item.answer}</p>
        </Card>
      ))}
    </div>
  );
}

