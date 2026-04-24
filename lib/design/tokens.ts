export const portalDesignTokens = {
  color: {
    brand: {
      primary: "#2F63E0",
      secondary: "#5A84ED",
    },
    text: {
      primary: "#182A4A",
      muted: "#64789B",
    },
    surface: {
      base: "#EDF3FC",
      soft: "#F7FAFF",
    },
    border: {
      subtle: "rgba(47, 99, 224, 0.14)",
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
