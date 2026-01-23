// Shared animation configurations

export const springConfigs = {
  // Smooth, no bounce - for subtle reveals
  smooth: { damping: 200 },

  // Snappy, minimal bounce - for UI elements
  snappy: { damping: 20, stiffness: 200 },

  // Bouncy entrance - for playful animations
  bouncy: { damping: 8 },

  // Heavy, slow, small bounce - for large elements
  heavy: { damping: 15, stiffness: 80, mass: 2 },

  // Quick snap - for counter flips
  quick: { damping: 30, stiffness: 300 }
} as const;

// Frame timing helpers (at 30fps)
export const FPS = 30;

export const timing = {
  // Scene boundaries (in frames)
  hookStart: 0,
  hookEnd: 150, // 5s

  problemStart: 150,
  problemEnd: 510, // 17s

  transformStart: 510,
  transformEnd: 900, // 30s

  ctaStart: 900,
  ctaEnd: 1350, // 45s

  // Durations
  totalFrames: 1350,
  totalSeconds: 45
} as const;

// Convert seconds to frames
export const secondsToFrames = (seconds: number): number => Math.round(seconds * FPS);

// Convert frames to seconds
export const framesToSeconds = (frames: number): number => frames / FPS;
