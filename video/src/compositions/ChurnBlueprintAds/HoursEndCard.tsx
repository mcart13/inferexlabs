import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { evolvePath } from "@remotion/paths";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";
import { ButtonShine } from "../../components/Motion";

/**
 * HoursEndCard - Premium end card for hours variant
 *
 * Features:
 * - "Recovered time" meter that fills up
 * - Animated checkmark with satisfying draw
 * - CTA button with premium shine effect
 * - URL with typewriter effect
 */

type RecoveredTimeMeterProps = {
  hours: number;
  localFrame: number;
  fps: number;
  accentColor: string;
};

const RecoveredTimeMeter: React.FC<RecoveredTimeMeterProps> = ({
  hours,
  localFrame,
  fps,
  accentColor
}) => {
  const frame = useCurrentFrame();

  // Meter fills up
  const fillProgress = interpolate(localFrame, [10, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic)
  });

  // Glow pulse when full
  const isComplete = fillProgress >= 0.99;
  const glowPulse = isComplete ? 0.4 + Math.sin(frame * 0.12) * 0.15 : 0;

  const meterWidth = 240;
  const meterHeight = 12;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16
      }}
    >
      {/* Meter */}
      <div
        style={{
          position: "relative",
          width: meterWidth,
          height: meterHeight,
          background: colors.surface,
          borderRadius: meterHeight / 2,
          border: `1px solid ${colors.border}`,
          overflow: "hidden"
        }}
      >
        {/* Fill */}
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 2,
            width: `${fillProgress * 100}%`,
            height: meterHeight - 4,
            background: `linear-gradient(90deg, ${accentColor}, ${colors.successGreen})`,
            borderRadius: (meterHeight - 4) / 2,
            boxShadow: isComplete ? `0 0 ${15 * glowPulse}px ${colors.successGreen}80` : undefined
          }}
        />

        {/* Highlight */}
        <div
          style={{
            position: "absolute",
            top: 3,
            left: 4,
            width: "30%",
            height: 2,
            background: "rgba(255,255,255,0.2)",
            borderRadius: 1
          }}
        />
      </div>

      {/* Hours recovered label */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 14,
          color: isComplete ? colors.successGreen : colors.mutedForeground,
          opacity: interpolate(localFrame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        <span style={{ fontWeight: 600 }}>{hours}+</span> hrs/wk recovered
      </div>
    </div>
  );
};

type AnimatedCheckmarkProps = {
  localFrame: number;
  color: string;
  size?: number;
};

const AnimatedCheckmark: React.FC<AnimatedCheckmarkProps> = ({ localFrame, color, size = 48 }) => {
  // Checkmark draw progress
  const drawProgress = interpolate(localFrame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });

  // Circle draw progress (starts earlier)
  const circleProgress = interpolate(localFrame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });

  // Scale bounce when complete
  const scaleProgress = spring({
    frame: Math.max(0, localFrame - 15),
    fps: 30,
    config: { damping: 8, stiffness: 150 }
  });

  const checkPath = "M 12 24 L 20 32 L 36 16";
  const circleRadius = size / 2 - 4;
  const circleCircumference = 2 * Math.PI * circleRadius;

  const checkEvolution = evolvePath(drawProgress, checkPath);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      style={{
        transform: `scale(${interpolate(scaleProgress, [0, 1], [0.8, 1])})`
      }}
    >
      <defs>
        <filter id="checkGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Circle background */}
      <circle
        cx={24}
        cy={24}
        r={circleRadius}
        fill={`${color}15`}
        stroke={color}
        strokeWidth={2}
        strokeDasharray={circleCircumference}
        strokeDashoffset={circleCircumference * (1 - circleProgress)}
        transform="rotate(-90 24 24)"
        filter="url(#checkGlow)"
      />

      {/* Checkmark */}
      <path
        d={checkPath}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={checkEvolution.strokeDasharray}
        strokeDashoffset={checkEvolution.strokeDashoffset}
        filter="url(#checkGlow)"
      />
    </svg>
  );
};

type HoursEndCardProps = {
  headline: string;
  subheadline?: string;
  ctaText: string;
  url: string;
  accentColor: string;
  hoursRecovered: number;
  localFrame: number;
  layout: {
    endCard: LayoutTransform;
    ctaButton: LayoutTransform;
    url: LayoutTransform;
    textStack: { gap: number };
  };
};

export const HoursEndCard: React.FC<HoursEndCardProps> = ({
  headline,
  subheadline,
  ctaText,
  url,
  accentColor,
  hoursRecovered,
  localFrame,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Container entrance
  const containerProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 100 }
  });

  // Staggered element entrances
  const headlineProgress = spring({
    frame: localFrame - 5,
    fps,
    config: { damping: 20, stiffness: 100 }
  });

  const meterDelay = 20;
  const ctaDelay = 40;
  const urlDelay = 55;

  // CTA button pulse
  const ctaVisible = localFrame > ctaDelay;
  const ctaPulse = ctaVisible ? 0.5 + Math.sin(frame * 0.1) * 0.1 : 0;

  // URL typewriter effect
  const urlChars = Math.floor(
    interpolate(localFrame - urlDelay, [0, 20], [0, url.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    })
  );
  const urlText = url.slice(0, urlChars);
  const showCursor = localFrame > urlDelay && urlChars < url.length;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        opacity: containerProgress,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerProgress, [0, 1], [30, 0]), scale: 1, rotate: 0 },
          layout.endCard
        )
      }}
    >
      {/* Success checkmark */}
      <div
        style={{
          opacity: interpolate(localFrame, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        <AnimatedCheckmark localFrame={localFrame} color={colors.successGreen} size={56} />
      </div>

      {/* Headline */}
      <div
        style={{
          textAlign: "center",
          maxWidth: 500,
          opacity: headlineProgress,
          transform: `translateY(${interpolate(headlineProgress, [0, 1], [15, 0])}px)`
        }}
      >
        <h2
          style={{
            fontFamily: fonts.serif,
            fontSize: 38,
            color: colors.cream,
            lineHeight: 1.2,
            margin: 0
          }}
        >
          {headline}
        </h2>
        {subheadline && (
          <p
            style={{
              fontFamily: fonts.sans,
              fontSize: 18,
              color: colors.mutedForeground,
              marginTop: 12,
              lineHeight: 1.4
            }}
          >
            {subheadline}
          </p>
        )}
      </div>

      {/* Recovered time meter */}
      <div
        style={{
          opacity: interpolate(localFrame - meterDelay, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        <RecoveredTimeMeter
          hours={hoursRecovered}
          localFrame={Math.max(0, localFrame - meterDelay)}
          fps={fps}
          accentColor={accentColor}
        />
      </div>

      {/* CTA and URL row */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginTop: 8
        }}
      >
        {/* CTA Button */}
        <div
          style={{
            position: "relative",
            opacity: interpolate(localFrame - ctaDelay, [0, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            }),
            transform: buildLayoutTransform(
              {
                x: 0,
                y: interpolate(
                  spring({
                    frame: Math.max(0, localFrame - ctaDelay),
                    fps,
                    config: { damping: 15, stiffness: 120 }
                  }),
                  [0, 1],
                  [10, 0]
                ),
                scale: 1,
                rotate: 0
              },
              layout.ctaButton
            )
          }}
        >
          <div
            style={{
              position: "relative",
              background: accentColor,
              color: colors.background,
              padding: "16px 36px",
              fontFamily: fonts.mono,
              fontSize: 14,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontWeight: 500,
              boxShadow: `0 0 ${30 * ctaPulse}px ${accentColor}60`,
              overflow: "hidden"
            }}
          >
            <ButtonShine color="rgba(255,255,255,0.3)" />
            {ctaText}
          </div>
        </div>

        {/* URL */}
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 13,
            color: colors.mutedForeground,
            letterSpacing: "0.12em",
            opacity: interpolate(localFrame - urlDelay, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            }),
            transform: buildLayoutTransform({ x: 0, y: 0, scale: 1, rotate: 0 }, layout.url)
          }}
        >
          {urlText}
          {showCursor && (
            <span
              style={{
                opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                color: accentColor
              }}
            >
              |
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
