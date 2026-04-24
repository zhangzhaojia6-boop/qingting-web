import { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border border-[var(--portal-color-border-subtle)] bg-[rgba(47,99,224,0.08)] px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
