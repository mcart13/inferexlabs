import { brand } from "../brand/brand";

// Brand colors matching Inferex Labs design system
export const colors = {
  // Core
  background: brand.colors.background,
  foreground: brand.colors.foreground,

  // Amber accent
  amber: brand.colors.amber,
  amberMuted: brand.colors.amberMuted,

  // Cream
  cream: brand.colors.cream,

  // Surfaces
  surface: brand.colors.surface,
  surfaceElevated: brand.colors.surfaceElevated,

  // Muted
  muted: brand.colors.muted,
  mutedForeground: brand.colors.mutedForeground,

  // Border
  border: brand.colors.border,

  // Semantic
  errorRed: brand.colors.error,
  successGreen: brand.colors.success,

  // Extended palette
  gradientStart: brand.colors.gradientStart,
  gradientEnd: brand.colors.gradientEnd
} as const;
