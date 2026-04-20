import { ReactNode } from "react";

import { Container } from "@/components/ui/container";

type SectionProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function Section({ children, className = "", innerClassName = "" }: SectionProps) {
  const sectionClassName = ["py-20 md:py-28", className].filter(Boolean).join(" ");

  return (
    <section className={sectionClassName}>
      <Container className={innerClassName}>{children}</Container>
    </section>
  );
}

