import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";
import { springConfigs } from "../lib/animations";
import { MiniPipeline } from "../components/Pipeline";
import { AnimatedUnderline } from "../components/TextReveal";

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase timing (within this 450-frame scene)
  // 0-150: Logo reveal
  // 150-240: Tagline
  // 240-450: CTA + hold

  // Logo animation
  const logoProgress = spring({
    frame,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 45
  });

  const logoOpacity = interpolate(logoProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const logoY = interpolate(logoProgress, [0, 1], [40, 0], {
    extrapolateRight: "clamp"
  });

  // Tagline animation
  const taglineProgress = spring({
    frame: frame - 90,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 30
  });

  const taglineOpacity = interpolate(taglineProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const taglineY = interpolate(taglineProgress, [0, 1], [20, 0], {
    extrapolateRight: "clamp"
  });

  // CTA animation
  const ctaProgress = spring({
    frame: frame - 180,
    fps,
    config: springConfigs.snappy,
    durationInFrames: 30
  });

  const ctaOpacity = interpolate(ctaProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const ctaY = interpolate(ctaProgress, [0, 1], [30, 0], {
    extrapolateRight: "clamp"
  });

  const ctaScale = interpolate(ctaProgress, [0, 1], [0.9, 1], {
    extrapolateRight: "clamp"
  });

  // URL animation
  const urlProgress = spring({
    frame: frame - 240,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 30
  });

  const urlOpacity = interpolate(urlProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  // Arrow pulse animation (for final frames)
  const arrowPulse = Math.sin(frame * 0.15) * 0.2 + 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background
      }}
    >
      {/* Background pipeline (subtle) */}
      <MiniPipeline opacity={0.15} />

      {/* Ambient glow behind logo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "40%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 400,
          background: `radial-gradient(ellipse, ${colors.amber}15 0%, transparent 70%)`,
          filter: "blur(60px)"
        }}
      />

      {/* Main content container */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32
        }}
      >
        {/* Logo / Brand name */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: logoOpacity,
            transform: `translateY(${logoY}px)`
          }}
        >
          <div
            style={{
              fontFamily: fonts.serif,
              fontSize: 96,
              color: colors.cream,
              letterSpacing: "-0.02em"
            }}
          >
            INFEREX LABS
          </div>
          <AnimatedUnderline width={400} delay={60} color={colors.amber} />
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 24,
            color: colors.mutedForeground,
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`
          }}
        >
          AI that moves the needle.
        </div>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            marginTop: 40,
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px) scale(${ctaScale})`
          }}
        >
          {/* Main CTA text */}
          <div
            style={{
              fontFamily: fonts.sans,
              fontSize: 36,
              color: colors.amber,
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: 12
            }}
          >
            Free 15-min AI Teardown
            <span
              style={{
                transform: `scale(${arrowPulse})`,
                display: "inline-block"
              }}
            >
              →
            </span>
          </div>

          {/* URL */}
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 20,
              color: colors.cream,
              opacity: urlOpacity,
              letterSpacing: "0.05em"
            }}
          >
            inferexlabs.com
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
