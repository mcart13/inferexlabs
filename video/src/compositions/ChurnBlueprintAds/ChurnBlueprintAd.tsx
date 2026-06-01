import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { fitTextOnNLines } from "@remotion/layout-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { SAFE_PADDING } from "../LinkedInChurnAd/constants";
import {
  FilmGrain,
  GradientBackground,
  GridBackground,
  NoiseOverlay,
  ScanlineOverlay,
  Vignette
} from "../../components/Background";
import { SceneCamera } from "../../components/Motion";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";
import { ChurnBlueprintAdProps } from "../../schemas/churnBlueprintAd";
import { Timeline60Days } from "./Timeline60Days";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { RevelationText } from "./RevelationText";
import { CinematicTimeline } from "./CinematicTimeline";
import { CinematicArchitecture } from "./CinematicArchitecture";
import { CinematicCTA } from "./CinematicCTA";
// Dramatic new components for spreadsheet variant
import { GlitchingSpreadsheet } from "./GlitchingSpreadsheet";
import { DisconnectedDataCards } from "./DisconnectedDataCards";
import { EnhancedPipelineDiagram } from "./EnhancedPipelineDiagram";
import { WordByWordReveal, HighlightedText } from "./WordByWordReveal";
import { PremiumEndCard } from "./PremiumEndCard";
import { SpreadsheetPipelineDiagram } from "./SpreadsheetPipelineDiagram";
import { PulseRing } from "../../components/Motion";
// NEW: Scroll-stopping components for hours variant
import { BurningClock } from "./BurningClock";
import { CostCounter } from "./CostCounter";
import { ChaosToOrder } from "./ChaosToOrder";
import { FlowingPipeline } from "./FlowingPipeline";
import { HoursEndCard } from "./HoursEndCard";

const AnimatedDiagram: React.FC<{
  accentColor: string;
  opacity: number;
  localFrame: number;
  fps: number;
}> = ({ accentColor, opacity, localFrame, fps }) => {
  const labels = ["Data", "ML Model", "Score", "Alerts"];

  // Subtle continuous glow pulse when diagram is complete (all boxes visible)
  const allBoxesVisible = localFrame > 3 * 8 + 15;
  const glowPulse = allBoxesVisible ? 0.6 + Math.sin(localFrame * 0.08) * 0.2 : 0;

  return (
    <svg width={520} height={140} style={{ opacity }}>
      <defs>
        <marker
          id="arrow"
          markerWidth="10"
          markerHeight="10"
          refX="8"
          refY="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={accentColor} />
        </marker>
        <filter id="boxGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {[0, 1, 2, 3].map((i) => {
        const boxDelay = i * 8;
        // Use snappier spring for more satisfying entrance
        const boxProgress = spring({
          frame: localFrame - boxDelay,
          fps,
          config: { damping: 18, stiffness: 150 }
        });
        // Scale from smaller with slight overshoot feel
        const boxScale = interpolate(boxProgress, [0, 1], [0.6, 1]);
        const boxOpacity = interpolate(boxProgress, [0, 1], [0, 1]);
        // Slide in from left for flowing motion
        const boxSlideX = interpolate(boxProgress, [0, 1], [-15, 0]);

        // Subtle glow intensity per box when complete
        const boxGlowOpacity = allBoxesVisible ? glowPulse : boxProgress > 0.5 ? 0.5 : 0;

        return (
          <g
            key={i}
            style={{
              opacity: boxOpacity,
              transform: `translate(${i * 130 + 45 + boxSlideX}px, 70px) scale(${boxScale})`,
              transformOrigin: "center"
            }}
          >
            <rect
              x={-45}
              y={-30}
              width={90}
              height={60}
              rx={10}
              fill={colors.surfaceElevated}
              stroke={`${accentColor}80`}
              strokeWidth={2}
              filter={boxGlowOpacity > 0 ? "url(#boxGlow)" : undefined}
              style={{ opacity: boxGlowOpacity > 0 ? 0.8 + boxGlowOpacity * 0.2 : 1 }}
            />
            <text
              x={0}
              y={5}
              textAnchor="middle"
              fill={colors.mutedForeground}
              fontSize={11}
              fontFamily={fonts.mono}
            >
              {labels[i]}
            </text>
          </g>
        );
      })}
      {[0, 1, 2].map((i) => {
        const arrowDelay = (i + 1) * 8 + 4;
        // Use snappier spring with slight bounce for energy
        const arrowProgress = spring({
          frame: localFrame - arrowDelay,
          fps,
          config: { damping: 15, stiffness: 180 }
        });
        // Arrow grows with slight overshoot
        const lineLength = interpolate(arrowProgress, [0, 1], [0, 30]);
        // Arrow head appears with fade
        const arrowHeadOpacity = interpolate(arrowProgress, [0.6, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });

        return (
          <g key={i}>
            <line
              x1={i * 130 + 90}
              y1={70}
              x2={i * 130 + 90 + lineLength}
              y2={70}
              stroke={accentColor}
              strokeWidth={2}
              opacity={arrowProgress}
            />
            {/* Arrow head as separate element for smoother appearance */}
            {arrowProgress > 0.6 && (
              <polygon
                points={`${i * 130 + 120},65 ${i * 130 + 130},70 ${i * 130 + 120},75`}
                fill={accentColor}
                opacity={arrowHeadOpacity}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

const Timeline: React.FC<{ accentColor: string; opacity: number }> = ({ accentColor, opacity }) => {
  return (
    <div style={{ opacity }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 12,
          fontFamily: fonts.mono,
          color: colors.mutedForeground
        }}
      >
        <span>Today</span>
        <div style={{ flex: 1, height: 2, background: `${accentColor}40` }} />
        <span style={{ color: accentColor }}>60 days</span>
        <div style={{ flex: 1, height: 2, background: `${accentColor}40` }} />
        <span>Renewal</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 12
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: accentColor,
              boxShadow: `0 0 12px ${accentColor}66`
            }}
          />
        ))}
      </div>
    </div>
  );
};

const AnimatedBeforeAfter: React.FC<{
  accentColor: string;
  opacity: number;
  localFrame: number;
  fps: number;
}> = ({ accentColor, opacity, localFrame, fps }) => {
  // Before card appears first with snappier entrance
  const beforeProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 120 }
  });

  // Strikethrough animation with easing for weighted feel
  const strikeDelay = 15;
  const strikeProgress = interpolate(localFrame - strikeDelay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });
  // Text fades more gradually as strikethrough passes
  const textFade = interpolate(strikeProgress, [0.3, 0.8], [1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Arrow animation with bounce for energy
  const arrowDelay = 20;
  const arrowProgress = spring({
    frame: localFrame - arrowDelay,
    fps,
    config: { damping: 12, stiffness: 180 }
  });
  // Arrow slides in from left with slight overshoot
  const arrowX = interpolate(arrowProgress, [0, 1], [-25, 0]);
  // Arrow scales up for impact
  const arrowScale = interpolate(arrowProgress, [0, 0.5, 1], [0.7, 1.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // After card appears with satisfying pop
  const afterDelay = 26;
  const afterProgress = spring({
    frame: localFrame - afterDelay,
    fps,
    config: { damping: 10, stiffness: 120 }
  });
  const afterScale = interpolate(afterProgress, [0, 1], [0.85, 1]);
  const afterY = interpolate(afterProgress, [0, 1], [8, 0]);

  // Glow pulse on "System" card - smoother sine wave
  const glowPulse =
    localFrame > afterDelay + 25
      ? 0.35 + Math.sin((localFrame - afterDelay - 25) * 0.12) * 0.15
      : 0;

  return (
    <div
      style={{
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 20,
        fontFamily: fonts.mono,
        fontSize: 14
      }}
    >
      {/* Before: Spreadsheet with weighted strikethrough */}
      <div
        style={{
          position: "relative",
          padding: "14px 20px",
          border: `1px solid ${colors.border}`,
          color: colors.mutedForeground,
          opacity: interpolate(beforeProgress, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(beforeProgress, [0, 1], [12, 0])}px)`
        }}
      >
        <span style={{ opacity: textFade }}>Spreadsheet</span>
        {/* Animated strikethrough line with thickness */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 10,
            height: 3,
            width: `${strikeProgress * 82}%`,
            background: colors.errorRed,
            transform: "translateY(-50%)",
            boxShadow: strikeProgress > 0.5 ? `0 0 8px ${colors.errorRed}60` : "none"
          }}
        />
      </div>

      {/* Arrow with energy */}
      <div
        style={{
          color: accentColor,
          fontSize: 26,
          fontWeight: 500,
          opacity: arrowProgress,
          transform: `translateX(${arrowX}px) scale(${arrowScale})`
        }}
      >
        {"\u2192"}
      </div>

      {/* After: System card with satisfying reveal */}
      <div
        style={{
          position: "relative",
          padding: "14px 20px",
          border: `2px solid ${accentColor}`,
          color: accentColor,
          background: `${accentColor}12`,
          opacity: afterProgress,
          transform: `scale(${afterScale}) translateY(${afterY}px)`,
          boxShadow: glowPulse > 0 ? `0 0 ${24 * glowPulse}px ${accentColor}50` : "none"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* Checkmark icon with smoother draw */}
          <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8.5L6.5 12L13 4"
              stroke={accentColor}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={16}
              strokeDashoffset={interpolate(afterProgress, [0, 1], [16, 0], {
                easing: Easing.out(Easing.quad)
              })}
            />
          </svg>
          <span>Automated System</span>
        </div>
      </div>
    </div>
  );
};

/** Prominent animated counter with dramatic effect for "Hours" variant */
const DramaticCounter: React.FC<{
  value: number;
  targetValue: number;
  accentColor: string;
  opacity: number;
  localFrame: number;
  fps: number;
}> = ({ value, targetValue, accentColor, opacity, localFrame, fps }) => {
  // Dramatic entrance: scale up from small with slight bounce
  const entranceProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 100 }
  });
  const scale = interpolate(entranceProgress, [0, 1], [0.5, 1]);

  // Blur to focus effect during entrance
  const blurAmount = interpolate(entranceProgress, [0, 0.6], [8, 0], {
    extrapolateRight: "clamp"
  });

  // Y offset for rising entrance
  const entranceY = interpolate(entranceProgress, [0, 1], [20, 0]);

  // Count completion timing (frame 70 is when counter hits target)
  const countComplete = value >= targetValue;
  const completionFrame = 70;
  const shakeFrame = countComplete ? localFrame - completionFrame : 0;

  // Refined shake: quick burst that decays naturally
  const shakeDecay = Math.max(0, 1 - shakeFrame / 12);
  const shakeAmount =
    countComplete && shakeFrame > 0 && shakeFrame < 12
      ? Math.sin(shakeFrame * 3) * 3 * shakeDecay
      : 0;

  // Glow intensity increases as counter rises - more dramatic
  const glowIntensity = interpolate(value, [0, targetValue * 0.5, targetValue], [0.15, 0.35, 0.7], {
    extrapolateRight: "clamp"
  });

  // Color transition from amber to red - smoother gradient
  const dangerProgress = interpolate(value, [0, targetValue * 0.6, targetValue], [0, 0.3, 1], {
    extrapolateRight: "clamp"
  });

  // Dynamic color based on progress
  const counterColor = dangerProgress > 0.65 ? colors.errorRed : accentColor;

  // Label opacity fades in slightly after number
  const labelOpacity = interpolate(entranceProgress, [0.3, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Underline grows after label appears
  const underlineWidth = interpolate(entranceProgress, [0.5, 1], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });

  return (
    <div
      style={{
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        transform: `scale(${scale}) translateX(${shakeAmount}px) translateY(${entranceY}px)`,
        filter: blurAmount > 0 ? `blur(${blurAmount}px)` : undefined
      }}
    >
      {/* Large counter number */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 120,
          fontWeight: 500,
          lineHeight: 1,
          color: counterColor,
          textShadow: `0 0 ${45 * glowIntensity}px ${counterColor}90`,
          letterSpacing: "-0.02em"
        }}
      >
        {value}+
      </div>
      {/* Label below - fades in after number */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 16,
          textTransform: "uppercase",
          letterSpacing: "0.25em",
          color: colors.mutedForeground,
          opacity: labelOpacity
        }}
      >
        hours/week wasted
      </div>
      {/* Accent underline - grows after label */}
      <div
        style={{
          width: underlineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${counterColor}, transparent)`,
          marginTop: 4,
          boxShadow: countComplete ? `0 0 12px ${counterColor}40` : "none"
        }}
      />
    </div>
  );
};

/** Small counter pill (legacy, for non-hours variants) */
const CounterPill: React.FC<{ value: number; accentColor: string; opacity: number }> = ({
  value,
  accentColor,
  opacity
}) => {
  return (
    <div
      style={{
        opacity,
        border: `1px solid ${accentColor}80`,
        color: accentColor,
        background: `${accentColor}12`,
        display: "inline-flex",
        alignItems: "center",
        padding: "8px 16px",
        fontFamily: fonts.mono,
        fontSize: 12,
        textTransform: "uppercase",
        letterSpacing: "0.12em"
      }}
    >
      {value}+ hours/week
    </div>
  );
};

export const ChurnBlueprintAd: React.FC<ChurnBlueprintAdProps> = ({
  headline,
  line2,
  line3,
  endLine1,
  endLine2,
  ctaText,
  url,
  variant,
  showCounter,
  counterEnd,
  primaryColor,
  accentColor,
  backgroundColor,
  textColor,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Timing constants (in frames at 30fps for 15s video = 450 frames)
  const SECTION_1_START = 0; // 0.0s - 3.0s (frames 0-90)
  const SECTION_2_START = 90; // 3.0s - 7.0s (frames 90-210)
  const SECTION_3_START = 210; // 7.0s - 11.0s (frames 210-330)
  const SECTION_4_START = 330; // 11.0s - 15.0s (frames 330-450)

  const isHoursVariant = variant === "hours";
  const is60DaysVariant = variant === "60days";
  const isSpreadsheetVariant = variant === "spreadsheet";

  // Section visibility with smooth crossfade transitions
  // Using longer fade durations and easing for professional feel
  const FADE_IN_DURATION = 15;
  const FADE_OUT_DURATION = 18;

  const section1Opacity = interpolate(
    frame,
    [
      SECTION_1_START,
      SECTION_1_START + FADE_IN_DURATION,
      SECTION_2_START - FADE_OUT_DURATION,
      SECTION_2_START
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }
  );

  const section2Opacity = interpolate(
    frame,
    [
      SECTION_2_START - 8,
      SECTION_2_START + FADE_IN_DURATION,
      SECTION_3_START - FADE_OUT_DURATION,
      SECTION_3_START
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }
  );

  const section3Opacity = interpolate(
    frame,
    [
      SECTION_3_START - 8,
      SECTION_3_START + FADE_IN_DURATION,
      SECTION_4_START - FADE_OUT_DURATION,
      SECTION_4_START
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }
  );

  const section4Opacity = interpolate(frame, [SECTION_4_START - 8, SECTION_4_START + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });

  // Spring animations for entrance effects
  const headlineProgress = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const line2Progress = spring({
    frame: frame - SECTION_2_START,
    fps,
    config: { damping: 15, stiffness: 80 }
  });
  const line3Progress = spring({
    frame: frame - SECTION_3_START,
    fps,
    config: { damping: 15, stiffness: 80 }
  });
  const endProgress = spring({
    frame: frame - SECTION_4_START,
    fps,
    config: { damping: 15, stiffness: 80 }
  });

  // Counter animation with easing for dramatic effect (for hours variant)
  const counterProgress = interpolate(frame, [10, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });
  const counterValue = Math.round(counterProgress * counterEnd);

  // Text fitting
  const headlineFit = fitTextOnNLines({
    text: headline,
    maxLines: 3,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.serif,
    fontWeight: 400,
    maxFontSize: 72,
    validateFontIsLoaded: false
  });

  const line2Fit = fitTextOnNLines({
    text: line2,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.sans,
    fontWeight: 400,
    maxFontSize: 36,
    validateFontIsLoaded: false
  });

  const line3Fit = fitTextOnNLines({
    text: line3,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.sans,
    fontWeight: 400,
    maxFontSize: 32,
    validateFontIsLoaded: false
  });

  const endLine1Fit = fitTextOnNLines({
    text: endLine1,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.serif,
    fontWeight: 400,
    maxFontSize: 44,
    validateFontIsLoaded: false
  });

  const endLine2Fit = fitTextOnNLines({
    text: endLine2,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.sans,
    fontWeight: 400,
    maxFontSize: 28,
    validateFontIsLoaded: false
  });

  // Local frames for nested animations
  const section2LocalFrame = Math.max(0, frame - SECTION_2_START);
  const section3LocalFrame = Math.max(0, frame - SECTION_3_START);

  // =====================================================
  // CINEMATIC 60 DAYS VARIANT - Premium visual experience
  // =====================================================
  if (is60DaysVariant) {
    return (
      <AbsoluteFill style={{ backgroundColor }}>
        <GradientBackground backgroundColor={backgroundColor} primaryColor={primaryColor} />
        <GridBackground opacity={0.06} />

        {/* SECTION 1: THE REVELATION (0-3s) */}
        <Sequence from={SECTION_1_START} durationInFrames={SECTION_2_START} premountFor={fps}>
          <SceneCamera intensity={0.6}>
            <RevelationText
              mainText="Most churn is predictable"
              emphasisText="60+ days early"
              accentColor={accentColor}
              layout={layout.headline}
            />
          </SceneCamera>
        </Sequence>

        {/* SECTION 2: THE PREDICTIVE TIMELINE (3-7s) */}
        <Sequence
          from={SECTION_2_START}
          durationInFrames={SECTION_3_START - SECTION_2_START}
          premountFor={fps}
        >
          <SceneCamera intensity={0.5}>
            <AbsoluteFill
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: SAFE_PADDING
              }}
            >
              <CinematicTimeline accentColor={accentColor} layout={layout.timeline} />
            </AbsoluteFill>
          </SceneCamera>
        </Sequence>

        {/* SECTION 3: THE ARCHITECTURE (7-11s) */}
        <Sequence
          from={SECTION_3_START}
          durationInFrames={SECTION_4_START - SECTION_3_START}
          premountFor={fps}
        >
          <SceneCamera intensity={0.4}>
            <AbsoluteFill
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: SAFE_PADDING
              }}
            >
              <CinematicArchitecture accentColor={accentColor} layout={layout.diagram} />
            </AbsoluteFill>
          </SceneCamera>
        </Sequence>

        {/* SECTION 4: THE PREMIUM CTA (11-15s) */}
        <Sequence from={SECTION_4_START} durationInFrames={450 - SECTION_4_START} premountFor={fps}>
          <SceneCamera intensity={0.3}>
            <CinematicCTA
              headline={endLine1}
              subheadline={endLine2}
              ctaText={ctaText}
              url={url}
              accentColor={accentColor}
              textColor={textColor}
              layout={{
                endCard: layout.endCard,
                ctaButton: layout.ctaButton,
                url: layout.url
              }}
            />
          </SceneCamera>
        </Sequence>

        <Vignette intensity={0.5} />
        <NoiseOverlay seed="cinematic-60days" />
        <ScanlineOverlay opacity={0.018} />
        <FilmGrain opacity={0.025} />
      </AbsoluteFill>
    );
  }

  // =====================================================
  // DRAMATIC SPREADSHEET VARIANT - Premium scroll-stopping experience
  // =====================================================
  if (isSpreadsheetVariant) {
    // Local frames for spreadsheet variant sections
    const section1LocalFrame = frame - SECTION_1_START;
    const section2LocalFrame = Math.max(0, frame - SECTION_2_START);
    const section3LocalFrame = Math.max(0, frame - SECTION_3_START);
    const section4LocalFrame = Math.max(0, frame - SECTION_4_START);

    return (
      <AbsoluteFill style={{ backgroundColor }}>
        <GradientBackground backgroundColor={backgroundColor} primaryColor={primaryColor} />
        <GridBackground opacity={0.05} />

        {/* SECTION 1: THE HOOK (0-3s) - Glitching spreadsheet breaks apart */}
        <SceneCamera intensity={0.6}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
              opacity: section1Opacity,
              padding: SAFE_PADDING
            }}
          >
            {/* Corrupted spreadsheet that fragments */}
            <GlitchingSpreadsheet accentColor={accentColor} localFrame={section1LocalFrame} />

            {/* Word-by-word dramatic headline with "lying" emphasis */}
            <WordByWordReveal
              text={headline}
              localFrame={section1LocalFrame}
              fontSize={46}
              maxWidth={width - SAFE_PADDING * 2}
              accentColor={accentColor}
              dangerWord="lying"
            />

            {/* Pulse ring impact on "lying" word */}
            {section1LocalFrame > 32 && section1LocalFrame < 65 && (
              <PulseRing
                centerX={width / 2}
                centerY={height / 2}
                color={colors.errorRed}
                maxRadius={180}
                startFrame={32}
                duration={45}
              />
            )}
          </div>
        </SceneCamera>

        {/* SECTION 2: THE PROBLEM (3-7s) - Chaotic disconnected data */}
        <SceneCamera intensity={0.4}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              opacity: section2Opacity,
              padding: SAFE_PADDING
            }}
          >
            {/* Highlighted problem statement */}
            <HighlightedText
              text={line2}
              highlightWords={["product", "billing", "support", "CRM"]}
              localFrame={section2LocalFrame}
              fontSize={26}
              accentColor={accentColor}
            />

            {/* Floating chaotic data cards with failing connections */}
            <DisconnectedDataCards accentColor={accentColor} localFrame={section2LocalFrame} />
          </div>
        </SceneCamera>

        {/* SECTION 3: THE SOLUTION (7-11s) - Enhanced pipeline with energy */}
        <SceneCamera intensity={0.3}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              opacity: section3Opacity,
              padding: SAFE_PADDING
            }}
          >
            {/* Solution text with keyword highlights */}
            <HighlightedText
              text={line3}
              highlightWords={["features", "score", "CRM", "alerts"]}
              localFrame={section3LocalFrame}
              fontSize={24}
              accentColor={accentColor}
            />

            {/* Dramatic pipeline with flowing energy packets */}
            <EnhancedPipelineDiagram
              accentColor={accentColor}
              layout={layout.diagram}
              localFrame={section3LocalFrame}
            />
          </div>
        </SceneCamera>

        {/* SECTION 4: THE CTA (11-15s) - Premium end card with effects */}
        <SceneCamera intensity={0.2}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: section4Opacity,
              padding: SAFE_PADDING
            }}
          >
            <PremiumEndCard
              title={endLine1}
              subtitle={endLine2}
              ctaText={ctaText}
              url={url}
              accentColor={accentColor}
              localFrame={section4LocalFrame}
              layout={layout}
            />
          </div>
        </SceneCamera>

        {/* Premium cinematic overlays */}
        <Vignette intensity={0.5} />
        <NoiseOverlay seed="churn-spreadsheet" />
        <ScanlineOverlay opacity={0.025} />
        <FilmGrain opacity={0.04} />
      </AbsoluteFill>
    );
  }

  // =====================================================
  // SCROLL-STOPPING HOURS VARIANT - Premium visual experience
  // =====================================================
  // Local frames for hours variant sections
  const section1LocalFrame = frame - SECTION_1_START;
  const section4LocalFrame = Math.max(0, frame - SECTION_4_START);

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <GradientBackground backgroundColor={backgroundColor} primaryColor={primaryColor} />
      <GridBackground opacity={0.06} />

      {/* SECTION 1: THE HOOK (0-3s) - Burning Clock + Cost Counter
          Visual: A clock where hours literally burn away + gas-pump style counter
          Goal: Make viewer FEEL the pain of wasted time */}
      <SceneCamera intensity={0.5}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            opacity: section1Opacity,
            padding: SAFE_PADDING
          }}
        >
          {/* Burning clock visualization */}
          <BurningClock
            hoursWasted={counterEnd}
            maxHours={40}
            accentColor={accentColor}
            localFrame={section1LocalFrame}
          />

          {/* Gas-pump style counter */}
          <CostCounter
            currentValue={counterValue}
            targetValue={counterEnd}
            accentColor={accentColor}
            localFrame={section1LocalFrame}
            label="Every week your team wastes"
            unit="hours/week"
            sublabel="on manual churn tracking"
          />
        </div>
      </SceneCamera>

      {/* SECTION 2: THE PROBLEM (3-7s) - Chaos to Order transition
          Visual: Scattered data particles coalesce into organized system
          Goal: Show the transformation from chaos to clarity */}
      <SceneCamera intensity={0.4}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            opacity: section2Opacity,
            padding: SAFE_PADDING
          }}
        >
          {/* Problem statement with highlighted keywords */}
          <HighlightedText
            text={line2}
            highlightWords={["scattered", "manual", "spreadsheets", "reactive"]}
            localFrame={section2LocalFrame}
            fontSize={24}
            accentColor={accentColor}
          />

          {/* Chaos to Order visualization */}
          <ChaosToOrder
            accentColor={accentColor}
            localFrame={section2LocalFrame}
            width={520}
            height={300}
          />
        </div>
      </SceneCamera>

      {/* SECTION 3: THE SOLUTION (7-11s) - Flowing Pipeline
          Visual: Data flows through curved paths with energy particles
          Goal: Show an elegant, automated system */}
      <SceneCamera intensity={0.3}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            opacity: section3Opacity,
            padding: SAFE_PADDING
          }}
        >
          {/* Solution text with highlights */}
          <HighlightedText
            text={line3}
            highlightWords={["automated", "real-time", "score", "alerts"]}
            localFrame={section3LocalFrame}
            fontSize={22}
            accentColor={accentColor}
          />

          {/* Flowing pipeline with energy */}
          <FlowingPipeline
            accentColor={accentColor}
            layout={layout.diagram}
            localFrame={section3LocalFrame}
          />
        </div>
      </SceneCamera>

      {/* SECTION 4: THE CTA (11-15s) - Premium End Card
          Visual: Success checkmark + recovered time meter + premium CTA
          Goal: Create urgency and memorable close */}
      <SceneCamera intensity={0.2}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: section4Opacity,
            padding: SAFE_PADDING
          }}
        >
          <HoursEndCard
            headline={endLine1}
            subheadline={endLine2}
            ctaText={ctaText}
            url={url}
            accentColor={accentColor}
            hoursRecovered={counterEnd}
            localFrame={section4LocalFrame}
            layout={{
              endCard: layout.endCard,
              ctaButton: layout.ctaButton,
              url: layout.url,
              textStack: layout.textStack
            }}
          />
        </div>
      </SceneCamera>

      {/* Premium cinematic overlays */}
      <Vignette intensity={0.5} />
      <NoiseOverlay seed="hours-scroll-stop" />
      <ScanlineOverlay opacity={0.02} />
      <FilmGrain opacity={0.035} />
    </AbsoluteFill>
  );
};
