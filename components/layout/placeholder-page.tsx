import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps) {
  return (
    <Section>
      <Card className="overflow-hidden px-6 py-10 md:px-10 md:py-14">
        <Badge>{eyebrow}</Badge>
        <div className="mt-4 max-w-3xl space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">{title}</h1>
          <p className="text-lg leading-8 text-white/72 md:text-xl">{description}</p>
        </div>
      </Card>
    </Section>
  );
}
