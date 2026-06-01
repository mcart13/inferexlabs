/**
 * Brand configuration for Inferex Labs
 * Single source of truth for brand tokens used in Remotion compositions
 */

export const brand = {
  // Core identity
  name: "Inferex Labs",
  tagline: "AI implementation that moves the needle.",
  urlOrHandle: "inferexlabs.com",

  // Direct brand tokens for quick wiring
  primaryColor: "#FFBF00",
  accentColor: "#FFBF00",
  backgroundColor: "#050505",
  textColor: "#EDE8DF",
  fontFamily: "DM Sans",
  logoPath: "brand/logo-256.png",

  // Colors (from main site design system)
  colors: {
    // Primary
    background: "#050505", // Deep black
    foreground: "#EDE8DF", // Cream text

    // Accent
    amber: "#FFBF00", // Electric amber
    amberMuted: "#B38F00",

    // Semantic
    cream: "#EDE8DF",
    surface: "#0F0F0F",
    surfaceElevated: "#171717",
    muted: "#1F1F1F",
    mutedForeground: "#8C8C8C",
    border: "#262626",

    // Status
    error: "#D93636",
    success: "#16A34A",

    // Extended palette for visuals
    gradientStart: "#0A0A0A",
    gradientEnd: "#050505"
  },

  // Typography
  fonts: {
    // These are loaded via @remotion/google-fonts in fonts.ts
    serif: "Instrument Serif", // Headlines
    mono: "JetBrains Mono", // Labels, technical text
    sans: "DM Sans" // Body, UI
  }
} as const;

export type Brand = typeof brand;
