import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";
import { springConfigs } from "../lib/animations";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Main number fade in
  const enterProgress = spring({
    frame,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 45
  });

  const opacity = interpolate(enterProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const y = interpolate(enterProgress, [0, 1], [30, 0], {
    extrapolateRight: "clamp"
  });

  // Subtext appears after main number
  const subtextProgress = spring({
    frame: frame - 30,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 30
  });

  const subtextOpacity = interpolate(subtextProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const subtextY = interpolate(subtextProgress, [0, 1], [15, 0], {
    extrapolateRight: "clamp"
  });

  // Flicker effect on last 3 digits
  const baseValue = 127000;
  const flickerAmount = Math.sin(frame * 0.8) * 50 + Math.sin(frame * 1.3) * 30;
  const displayValue = Math.round(baseValue + flickerAmount);

  // Subtle parallax/drift
  const driftX = Math.sin(frame * 0.02) * 5;
  const driftY = Math.cos(frame * 0.015) * 3;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translate(${driftX}px, ${driftY}px)`
        }}
      >
        {/* Main dollar amount */}
        <div
          style={{
            fontFamily: fonts.serif,
            fontSize: 220,
            color: colors.cream,
            opacity,
            transform: `translateY(${y}px)`,
            fontVariantNumeric: "tabular-nums"
          }}
        >
          ${displayValue.toLocaleString("en-US")}
        </div>

        {/* Subtext */}
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 24,
            color: colors.mutedForeground,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            opacity: subtextOpacity,
            transform: `translateY(${subtextY}px)`,
            marginTop: 24
          }}
        >
          wasted on manual work this year
        </div>
      </div>
    </AbsoluteFill>
  );
};
