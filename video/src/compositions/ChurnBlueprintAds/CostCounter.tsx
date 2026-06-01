import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { noise2D } from "@remotion/noise";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";

/**
 * CostCounter - A gas-pump-style counter that shows hours bleeding away
 *
 * Visual concept: Like the spinning numbers at a gas pump, but for time.
 * Each digit rolls up dramatically, with a subtle blur during motion.
 * The "cost" metaphor makes the waste feel financially painful.
 */

type RollingDigitProps = {
  value: number;
  localFrame: number;
  digitIndex: number;
  fps: number;
  totalDigits: number;
};

const RollingDigit: React.FC<RollingDigitProps> = ({
  value,
  localFrame,
  digitIndex,
  fps,
  totalDigits
}) => {
  const frame = useCurrentFrame();

  // Stagger the digit reveals - rightmost digit starts first
  const delay = (totalDigits - digitIndex - 1) * 3;

  // Spring for entrance
  const entranceProgress = spring({
    frame: localFrame - delay,
    fps,
    config: { damping: 15, stiffness: 120 }
  });

  // Calculate the displayed value based on animation progress
  // This creates the "rolling" effect
  const rollingProgress = interpolate(localFrame - delay, [0, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic)
  });

  // Current displayed digit with rolling animation
  const currentValue = Math.floor(rollingProgress * value);

  // Micro-movement for organic feel
  const microY = noise2D(`digit-${digitIndex}`, frame * 0.1, 0) * 0.5;

  // Blur during rapid rolling
  const isRolling = rollingProgress < 0.95 && rollingProgress > 0.05;
  const blurAmount = isRolling ? interpolate(rollingProgress, [0, 0.5, 1], [0, 2, 0]) : 0;

  // Subtle glow on final value
  const glowOpacity = rollingProgress > 0.9 ? interpolate(rollingProgress, [0.9, 1], [0, 0.5]) : 0;

  const digitWidth = 56;
  const digitHeight = 80;

  return (
    <div
      style={{
        position: "relative",
        width: digitWidth,
        height: digitHeight,
        overflow: "hidden",
        opacity: entranceProgress,
        transform: `translateY(${interpolate(entranceProgress, [0, 1], [20, 0]) + microY}px)`
      }}
    >
      {/* Background panel */}
      <div
        style={{
          position: "absolute",
          inset: 2,
          background: colors.surface,
          borderRadius: 6,
          border: `1px solid ${colors.border}`,
          boxShadow: `inset 0 2px 8px rgba(0,0,0,0.4)`
        }}
      />

      {/* Digit display */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fonts.mono,
          fontSize: 48,
          fontWeight: 500,
          color: colors.cream,
          filter: blurAmount > 0 ? `blur(${blurAmount}px)` : undefined,
          textShadow: glowOpacity > 0 ? `0 0 20px rgba(255,191,0,${glowOpacity})` : undefined
        }}
      >
        {currentValue}
      </div>

      {/* Highlight line at top */}
      <div
        style={{
          position: "absolute",
          top: 4,
          left: 6,
          right: 6,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${colors.mutedForeground}40, transparent)`
        }}
      />
    </div>
  );
};

type CostCounterProps = {
  currentValue: number;
  targetValue: number;
  accentColor: string;
  localFrame: number;
  label: string;
  unit: string;
  sublabel?: string;
};

export const CostCounter: React.FC<CostCounterProps> = ({
  currentValue,
  targetValue,
  accentColor,
  localFrame,
  label,
  unit,
  sublabel
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Parse the target value into digits
  const targetString = targetValue.toString();
  const digits = targetString.split("").map(Number);

  // Container entrance
  const containerProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 100 }
  });

  // Value progress for color transitions
  const valueProgress = currentValue / targetValue;

  // Color shifts from amber to red as value increases
  const dangerProgress = interpolate(valueProgress, [0.5, 0.8, 1], [0, 0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Glow intensity increases with value
  const glowIntensity = interpolate(valueProgress, [0, 0.7, 1], [0.1, 0.3, 0.6], {
    extrapolateRight: "clamp"
  });

  // Shake effect when counter reaches target
  const isComplete = currentValue >= targetValue;
  const shakeDecay = isComplete ? Math.max(0, 1 - (localFrame - 70) / 15) : 0;
  const shakeX = isComplete ? Math.sin((localFrame - 70) * 2.5) * 4 * shakeDecay : 0;

  // Current color based on danger level
  const currentColor = dangerProgress > 0.7 ? colors.errorRed : accentColor;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity: containerProgress,
        transform: `translateY(${interpolate(containerProgress, [0, 1], [30, 0])}px) translateX(${shakeX}px)`
      }}
    >
      {/* Label above */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.3em",
          color: colors.mutedForeground,
          opacity: interpolate(containerProgress, [0.3, 0.7], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        {label}
      </div>

      {/* Counter panel */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 4,
          padding: "12px 20px",
          background: colors.surfaceElevated,
          borderRadius: 12,
          border: `2px solid ${currentColor}40`,
          boxShadow: `0 0 ${30 * glowIntensity}px ${currentColor}30, inset 0 0 30px rgba(0,0,0,0.3)`
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            inset: -20,
            background: `radial-gradient(ellipse at center, ${currentColor}${Math.round(
              glowIntensity * 60
            )
              .toString(16)
              .padStart(2, "0")} 0%, transparent 70%)`,
            filter: "blur(20px)",
            pointerEvents: "none"
          }}
        />

        {/* Digits */}
        <div style={{ display: "flex", gap: 6, position: "relative" }}>
          {digits.map((digit, i) => (
            <RollingDigit
              key={i}
              value={digit}
              localFrame={localFrame}
              digitIndex={i}
              fps={fps}
              totalDigits={digits.length}
            />
          ))}
        </div>

        {/* Plus sign */}
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 36,
            color: currentColor,
            marginLeft: 4,
            opacity: interpolate(localFrame, [40, 55], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            }),
            textShadow: isComplete ? `0 0 15px ${currentColor}` : undefined
          }}
        >
          +
        </div>
      </div>

      {/* Unit below */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 18,
          textTransform: "uppercase",
          letterSpacing: "0.25em",
          color: currentColor,
          opacity: interpolate(localFrame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          }),
          textShadow: `0 0 20px ${currentColor}50`
        }}
      >
        {unit}
      </div>

      {/* Sublabel */}
      {sublabel && (
        <div
          style={{
            fontFamily: fonts.sans,
            fontSize: 14,
            color: colors.mutedForeground,
            opacity: interpolate(localFrame, [50, 70], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            }),
            marginTop: -4
          }}
        >
          {sublabel}
        </div>
      )}

      {/* Accent line */}
      <div
        style={{
          width: interpolate(localFrame, [60, 80], [0, 180], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad)
          }),
          height: 2,
          background: `linear-gradient(90deg, transparent, ${currentColor}, transparent)`,
          boxShadow: isComplete ? `0 0 12px ${currentColor}` : undefined,
          marginTop: 4
        }}
      />
    </div>
  );
};
