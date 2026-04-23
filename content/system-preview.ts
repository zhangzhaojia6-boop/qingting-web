export const systemOverviewItems = [
  { moduleId: "14", title: "Design Tokens Baseline", route: "/system-preview", status: "active" },
  { moduleId: "15", title: "Component States", route: "/system-preview", status: "active" },
  { moduleId: "16", title: "Motion Storyboard", route: "/system-preview", status: "active" },
  { moduleId: "17", title: "Responsive Matrix", route: "/system-preview", status: "active" },
  { moduleId: "18", title: "System Checklist", route: "/system-preview", status: "active" },
] as const;

export const designTokenItems = [
  { token: "--portal-color-brand-primary", value: "#8FD8FF", usage: "Brand Accent" },
  { token: "--portal-radius-base", value: "1rem", usage: "Form And Card Radius" },
  { token: "--portal-motion-enter-ms", value: "180ms", usage: "Enter Transition" },
] as const;

export const componentStateItems = [
  { component: "Button", state: "primary / secondary / ghost", signal: "统一交互层级" },
  { component: "Input", state: "default / focus", signal: "焦点边界稳定" },
  { component: "Textarea", state: "default / focus", signal: "多行输入一致" },
  { component: "Card", state: "base surface", signal: "信息层次清晰" },
] as const;

export const motionStoryboardItems = [
  { sequence: "Hero Orb Drift", trigger: "page-load", durationMs: 20000, timing: "ease-in-out" },
  { sequence: "Hero Cluster Drift", trigger: "page-load", durationMs: 14000, timing: "ease-in-out" },
  { sequence: "Button Hover Lift", trigger: "hover", durationMs: 180, timing: "ease" },
] as const;

export const responsiveItems = [
  { breakpoint: "Desktop 1440", layout: "2-column stage + wide shells", container: "max 1280px" },
  { breakpoint: "Tablet 1024", layout: "single stage + compact cards", container: "edge 1rem" },
  { breakpoint: "Mobile 390", layout: "single column stack", container: "edge 1rem" },
] as const;
