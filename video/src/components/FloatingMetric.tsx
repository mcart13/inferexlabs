import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";

type FloatingMetricProps = {
  text: string;
  type: "invoice" | "error" | "time" | "label";
  startX: number;
  startY: number;
  velocityX?: number;
  velocityY?: number;
  rotation?: number;
  scale?: number;
  delay?: number;
  opacity?: number;
  depth?: number; // 0-1, affects blur and size
};

export const FloatingMetric: React.FC<FloatingMetricProps> = ({
  text,
  type,
  startX,
  startY,
  velocityX = 0,
  velocityY = -0.5,
  rotation = 0,
  scale = 1,
  delay = 0,
  opacity = 1,
  depth = 1
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);

  // Calculate position based on velocity
  const x = startX + velocityX * localFrame;
  const y = startY + velocityY * localFrame;

  // Fade in
  const fadeIn = interpolate(localFrame, [0, 10], [0, opacity], {
    extrapolateRight: "clamp"
  });

  // Depth affects blur and size
  const blur = interpolate(depth, [0, 1], [4, 0]);
  const depthScale = interpolate(depth, [0, 1], [0.6, 1]);

  // Style based on type
  const style = getStyleForType(type);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `rotate(${rotation}deg) scale(${scale * depthScale})`,
        opacity: fadeIn,
        filter: blur > 0 ? `blur(${blur}px)` : undefined,
        ...style
      }}
    >
      {text}
    </div>
  );
};

function getStyleForType(type: FloatingMetricProps["type"]): React.CSSProperties {
  switch (type) {
    case "invoice":
      return {
        fontFamily: fonts.mono,
        fontSize: 14,
        color: colors.mutedForeground,
        padding: "4px 8px",
        backgroundColor: colors.surface,
        border: `1px solid ${colors.border}`
      };
    case "error":
      return {
        fontFamily: fonts.mono,
        fontSize: 12,
        color: colors.errorRed,
        padding: "2px 6px",
        backgroundColor: `${colors.errorRed}20`,
        border: `1px solid ${colors.errorRed}40`,
        textTransform: "uppercase",
        letterSpacing: "0.05em"
      };
    case "time":
      return {
        fontFamily: fonts.mono,
        fontSize: 16,
        color: colors.mutedForeground,
        fontVariantNumeric: "tabular-nums"
      };
    case "label":
      return {
        fontFamily: fonts.mono,
        fontSize: 11,
        color: colors.mutedForeground,
        textTransform: "uppercase",
        letterSpacing: "0.1em"
      };
    default:
      return {};
  }
}

// Pre-defined metric data for the problem scene
export const problemMetrics = [
  // Invoices
  {
    text: "INVOICE #4,271",
    type: "invoice" as const,
    startX: 200,
    startY: 300,
    depth: 1,
    delay: 0
  },
  {
    text: "INVOICE #4,272",
    type: "invoice" as const,
    startX: 1400,
    startY: 450,
    depth: 0.8,
    delay: 10
  },
  {
    text: "INVOICE #4,273",
    type: "invoice" as const,
    startX: 600,
    startY: 600,
    depth: 0.6,
    delay: 20
  },
  {
    text: "INVOICE #4,274",
    type: "invoice" as const,
    startX: 1100,
    startY: 250,
    depth: 0.9,
    delay: 30
  },
  {
    text: "INVOICE #4,275",
    type: "invoice" as const,
    startX: 300,
    startY: 500,
    depth: 0.7,
    delay: 45
  },

  // Labels
  { text: "MANUAL ENTRY", type: "label" as const, startX: 800, startY: 400, depth: 1, delay: 15 },
  {
    text: "PENDING REVIEW",
    type: "label" as const,
    startX: 400,
    startY: 700,
    depth: 0.8,
    delay: 25
  },
  {
    text: "COPY → PASTE",
    type: "label" as const,
    startX: 1200,
    startY: 550,
    depth: 0.9,
    delay: 35
  },
  { text: "MANUAL ENTRY", type: "label" as const, startX: 150, startY: 350, depth: 0.6, delay: 50 },
  { text: "DATA ENTRY", type: "label" as const, startX: 1500, startY: 300, depth: 0.7, delay: 60 },

  // Errors
  { text: "MISMATCH", type: "error" as const, startX: 950, startY: 320, depth: 1, delay: 40 },
  { text: "RETRY", type: "error" as const, startX: 500, startY: 480, depth: 0.9, delay: 55 },
  { text: "DUPLICATE", type: "error" as const, startX: 1300, startY: 650, depth: 0.8, delay: 70 },
  { text: "ERROR", type: "error" as const, startX: 250, startY: 600, depth: 0.7, delay: 85 },

  // Time stamps
  { text: "02:34:17", type: "time" as const, startX: 700, startY: 280, depth: 0.9, delay: 5 },
  { text: "00:47:32", type: "time" as const, startX: 1050, startY: 500, depth: 0.7, delay: 30 },
  { text: "01:23:45", type: "time" as const, startX: 350, startY: 420, depth: 0.8, delay: 45 }
];

// More metrics that appear later for increasing chaos
export const chaosMetrics = [
  {
    text: "INVOICE #4,276",
    type: "invoice" as const,
    startX: 100,
    startY: 200,
    depth: 0.5,
    delay: 90
  },
  {
    text: "INVOICE #4,277",
    type: "invoice" as const,
    startX: 1600,
    startY: 350,
    depth: 0.6,
    delay: 100
  },
  {
    text: "INVOICE #4,278",
    type: "invoice" as const,
    startX: 500,
    startY: 150,
    depth: 0.4,
    delay: 110
  },
  { text: "TIMEOUT", type: "error" as const, startX: 900, startY: 600, depth: 0.9, delay: 95 },
  { text: "FAILED", type: "error" as const, startX: 1200, startY: 200, depth: 0.8, delay: 105 },
  {
    text: "VALIDATION ERROR",
    type: "error" as const,
    startX: 400,
    startY: 550,
    depth: 0.7,
    delay: 115
  },
  { text: "PROCESSING", type: "label" as const, startX: 750, startY: 700, depth: 0.6, delay: 100 },
  { text: "WAITING", type: "label" as const, startX: 1400, startY: 480, depth: 0.5, delay: 110 },
  { text: "03:12:08", type: "time" as const, startX: 200, startY: 450, depth: 0.6, delay: 95 },
  { text: "04:56:23", type: "time" as const, startX: 1100, startY: 380, depth: 0.5, delay: 105 }
];
