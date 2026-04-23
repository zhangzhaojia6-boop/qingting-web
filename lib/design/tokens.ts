export const portalDesignTokens = {
  color: {
    brand: {
      primary: "#8FD8FF",
      secondary: "#86F0D1",
    },
    text: {
      primary: "#F5F7FA",
      muted: "#AAB3C0",
    },
    surface: {
      base: "#07090D",
      soft: "#0D1117",
    },
    border: {
      subtle: "rgba(255, 255, 255, 0.12)",
    },
  },
  radius: {
    base: "1rem",
    sm: "0.75rem",
    lg: "1.5rem",
  },
  motion: {
    enterMs: "180ms",
  },
} as const;

export const portalTokenVars = {
  colorBrandPrimary: "--portal-color-brand-primary",
  radiusBase: "--portal-radius-base",
  motionEnterMs: "--portal-motion-enter-ms",
} as const;
