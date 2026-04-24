import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "button-shell button-shell--primary",
  secondary: "button-shell button-shell--secondary",
  ghost: "button-shell button-shell--ghost",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center text-[var(--portal-color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portal-color-brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portal-color-surface-base)]",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a href={href} className={classes}>
      <span>{children}</span>
      {variant === "ghost" ? null : <span className="button-shell__arrow">↗</span>}
    </a>
  );
}
