import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={["card-surface text-[var(--portal-color-text-primary)]", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
