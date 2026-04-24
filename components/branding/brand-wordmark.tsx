import { BrandMark } from "@/components/branding/brand-mark";
import { siteSettings } from "@/content/site";

type BrandWordmarkProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  subtitle?: string;
  showMark?: boolean;
};

export function BrandWordmark({
  className = "",
  size = "md",
  subtitle = "QINGTING NETWORK",
  showMark = true,
}: BrandWordmarkProps) {
  const classes = ["brand-wordmark", `brand-wordmark--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="brand-wordmark__lockup">
        {showMark ? <BrandMark /> : null}
        <span className="brand-wordmark__cn">{siteSettings.name}</span>
      </div>
      <span className="brand-wordmark__en">{subtitle}</span>
    </div>
  );
}
