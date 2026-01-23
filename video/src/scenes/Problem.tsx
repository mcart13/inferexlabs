import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";
import { springConfigs } from "../lib/animations";
import { FloatingMetric, problemMetrics, chaosMetrics } from "../components/FloatingMetric";
import { TextReveal } from "../components/TextReveal";

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Counter in corner - starts at 127,000 and climbs
  const counterValue = 127000 + Math.floor(frame * 2.5);

  // Counter shrink and move to corner
  const shrinkProgress = spring({
    frame,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 45
  });

  const counterScale = interpolate(shrinkProgress, [0, 1], [1, 0.25], {
    extrapolateRight: "clamp"
  });

  const counterX = interpolate(shrinkProgress, [0, 1], [0, -750], {
    extrapolateRight: "clamp"
  });

  const counterY = interpolate(shrinkProgress, [0, 1], [0, -400], {
    extrapolateRight: "clamp"
  });

  // Chaos acceleration - metrics move faster over time
  const chaosMultiplier = interpolate(frame, [0, 300], [1, 2.5], {
    extrapolateRight: "clamp"
  });

  // All metrics combined
  const allMetrics = [...problemMetrics, ...chaosMetrics];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background
      }}
    >
      {/* Floating metrics - the chaos */}
      {allMetrics.map((metric, index) => (
        <FloatingMetric
          key={`${metric.text}-${index}`}
          text={metric.text}
          type={metric.type}
          startX={metric.startX}
          startY={metric.startY}
          depth={metric.depth}
          delay={metric.delay}
          velocityY={-0.3 * chaosMultiplier}
          velocityX={(Math.random() - 0.5) * 0.5 * chaosMultiplier}
          rotation={(Math.random() - 0.5) * 10}
        />
      ))}

      {/* Corner counter */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(calc(-50% + ${counterX}px), calc(-50% + ${counterY}px)) scale(${counterScale})`
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start"
          }}
        >
          <div
            style={{
              fontFamily: fonts.serif,
              fontSize: 200,
              color: colors.cream,
              fontVariantNumeric: "tabular-nums",
              lineHeight: 1
            }}
          >
            ${counterValue.toLocaleString("en-US")}
          </div>
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 16,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginTop: 8
            }}
          >
            wasted
          </div>
        </div>
      </div>

      {/* Center text overlay - appears at ~150 frames (5s into this scene = 10s total) */}
      <TextReveal text="Every manual process is a leak." delay={150} duration={90} fontSize={32} />
    </AbsoluteFill>
  );
};
