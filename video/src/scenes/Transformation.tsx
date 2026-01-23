import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";
import { springConfigs } from "../lib/animations";
import { Pipeline } from "../components/Pipeline";
import { TextReveal } from "../components/TextReveal";

export const Transformation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Freeze (0-15 frames)
  // Phase 2: Convergence (15-60 frames)
  // Phase 3: Pipeline assembly (60-120 frames)
  // Phase 4: Counter flip (90-150 frames)
  // Phase 5: Steady state with text overlay

  const freezeEnd = 15;
  const convergenceEnd = 60;
  const pipelineStart = 45;

  // Convergence effect - everything pulls to center
  const convergenceProgress = spring({
    frame: frame - freezeEnd,
    fps,
    config: { damping: 15, stiffness: 100 },
    durationInFrames: 45
  });

  // Screen flash on convergence
  const flashOpacity = interpolate(frame, [freezeEnd, freezeEnd + 5, freezeEnd + 15], [0, 0.3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Counter value - frozen then flips
  const finalWastedValue = 127943; // Final value from problem scene
  const savedValue = finalWastedValue;

  // Counter flip animation
  const counterFlipProgress = spring({
    frame: frame - 90,
    fps,
    config: springConfigs.snappy,
    durationInFrames: 30
  });

  const isFlipped = counterFlipProgress > 0.5;
  const counterRotation = interpolate(counterFlipProgress, [0, 1], [0, 180], {
    extrapolateRight: "clamp"
  });

  // Pipeline fade in
  const pipelineOpacity = interpolate(frame, [pipelineStart, pipelineStart + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Glow effect on transformation
  const glowIntensity = interpolate(
    frame,
    [convergenceEnd, convergenceEnd + 30, convergenceEnd + 60],
    [0, 1, 0.3],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.amber}30 0%, transparent 70%)`,
          opacity: glowIntensity,
          filter: "blur(40px)"
        }}
      />

      {/* Flash effect */}
      <AbsoluteFill
        style={{
          backgroundColor: colors.amber,
          opacity: flashOpacity
        }}
      />

      {/* Pipeline - center of screen */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "45%",
          transform: "translate(-50%, -50%)",
          opacity: pipelineOpacity
        }}
      >
        <Pipeline assemblyDelay={0} flowSpeed={1} />
      </div>

      {/* Counter with flip effect - top left corner */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          perspective: 1000
        }}
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${counterRotation}deg)`
          }}
        >
          {/* Front face (wasted) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              opacity: isFlipped ? 0 : 1
            }}
          >
            <div
              style={{
                fontFamily: fonts.serif,
                fontSize: 48,
                color: colors.cream,
                fontVariantNumeric: "tabular-nums"
              }}
            >
              ${finalWastedValue.toLocaleString("en-US")}
            </div>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 12,
                color: colors.mutedForeground,
                textTransform: "uppercase",
                letterSpacing: "0.1em"
              }}
            >
              wasted
            </div>
          </div>

          {/* Back face (saved) */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              backfaceVisibility: "hidden",
              transform: "rotateX(180deg)",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              opacity: isFlipped ? 1 : 0
            }}
          >
            <div
              style={{
                fontFamily: fonts.serif,
                fontSize: 48,
                color: colors.amber,
                fontVariantNumeric: "tabular-nums",
                textShadow: `0 0 30px ${colors.amber}60`
              }}
            >
              ${savedValue.toLocaleString("en-US")}
            </div>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 12,
                color: colors.amber,
                textTransform: "uppercase",
                letterSpacing: "0.1em"
              }}
            >
              saved
            </div>
          </div>
        </div>
      </div>

      {/* Text overlay - "What if it processed itself?" */}
      <TextReveal
        text="What if it processed itself?"
        delay={240} // ~8 seconds into transformation
        duration={90}
        fontSize={36}
      />
    </AbsoluteFill>
  );
};
