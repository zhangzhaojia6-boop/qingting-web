type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <span className={["brand-mark", className].filter(Boolean).join(" ")} aria-hidden="true">
      <span className="brand-mark__arc brand-mark__arc--a" />
      <span className="brand-mark__arc brand-mark__arc--b" />
      <span className="brand-mark__node brand-mark__node--a" />
      <span className="brand-mark__node brand-mark__node--b" />
    </span>
  );
}
