import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import { noise2D, noise3D } from "@remotion/noise";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { z } from "zod";
import { colors } from "../../../lib/colors";
import { fonts } from "../../../lib/fonts";
import { PulseRing } from "../../../components/Motion";

// Schema for Remotion Studio controls
export const massiveCounterSchema = z.object({
  targetValue: z.number().default(20).describe("Counter target value"),
  accentColor: z.string().default("#FFBF00").describe("Accent color"),
  duration: z.number().default(70).describe("Frames to count to target"),
  x: z.number().default(0).describe("X offset in px"),
  y: z.number().default(0).describe("Y offset in px"),
  scale: z.number().default(1).describe("Scale multiplier"),
  rotate: z.number().default(0).describe("Rotation in degrees"),
  opacity: z.number().default(1).describe("Opacity (0-1)"),
  fontSize: z.number().default(280).describe("Counter font size"),
  labelFontSize: z.number().default(18).describe("Label font size"),
  glowIntensity: z.number().default(1).describe("Glow intensity multiplier")
});

export type MassiveCounterProps = {
  targetValue: number;
  accentColor: string;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  fontSize?: number;
  labelFontSize?: number;
  glowIntensity?: number;
};

/**
 * ChromaticAberration - RGB split effect for tension
 */
const ChromaticAberration: React.FC<{
  intensity: number;
  children: React.ReactNode;
}> = ({ intensity, children }) => {
  const offset = intensity * 4;

  return (
    <div style={{ position: "relative" }}>
      {/* Red channel - shifted left */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${-offset}px)`,
          opacity: intensity * 0.7,
          mixBlendMode: "screen",
          filter: "url(#redChannel)"
        }}
      >
        {children}
      </div>

      {/* Blue channel - shifted right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${offset}px)`,
          opacity: intensity * 0.7,
          mixBlendMode: "screen",
          filter: "url(#blueChannel)"
        }}
      >
        {children}
      </div>

      {/* Main content */}
      <div style={{ position: "relative" }}>{children}</div>

      {/* SVG filters for color channels */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <filter id="redChannel">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
          </filter>
          <filter id="blueChannel">
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

/**
 * SparkParticle - Individual spark that flies off the number
 */
const SparkParticle: React.FC<{
  id: number;
  startFrame: number;
  color: string;
  originX: number;
  originY: number;
}> = ({ id, startFrame, color, originX, originY }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > 30) return null;

  // Spark trajectory
  const angle = random(`spark-angle-${id}`) * Math.PI * 2;
  const speed = 3 + random(`spark-speed-${id}`) * 5;
  const size = 2 + random(`spark-size-${id}`) * 4;

  const x = originX + Math.cos(angle) * speed * localFrame;
  const y = originY + Math.sin(angle) * speed * localFrame - localFrame * 0.3;

  const opacity = interpolate(localFrame, [0, 5, 25, 30], [0, 1, 0.8, 0], {
    extrapolateRight: "clamp"
  });

  const sparkScale = interpolate(localFrame, [0, 5, 30], [0.5, 1, 0.3], {
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity,
        transform: `scale(${sparkScale})`,
        boxShadow: `0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color}80`
      }}
    />
  );
};

/**
 * GlitchDigit - Single digit that can glitch
 */
const GlitchDigit: React.FC<{
  digit: string;
  frame: number;
  glitchIntensity: number;
  color: string;
  fontSize: number;
}> = ({ digit, frame, glitchIntensity, color, fontSize }) => {
  // Glitch effect - random character substitution
  const shouldGlitch =
    glitchIntensity > 0 && frame % 4 === 0 && random(`glitch-${frame}`) < glitchIntensity;
  const glitchChars = "0123456789#$%&@!";
  const displayChar = shouldGlitch
    ? glitchChars[Math.floor(random(`glitch-char-${frame}`) * glitchChars.length)]
    : digit;

  // Scanline slice effect
  const sliceOffset = shouldGlitch ? (random(`slice-${frame}`) - 0.5) * 8 : 0;

  return (
    <span
      style={{
        display: "inline-block",
        transform: `translateX(${sliceOffset}px)`,
        color
      }}
    >
      {displayChar}
    </span>
  );
};

/**
 * HeartbeatPulse - Pulsing background effect synced to count
 */
const HeartbeatPulse: React.FC<{
  intensity: number;
  color: string;
  width: number;
  height: number;
}> = ({ intensity, color, width, height }) => {
  const frame = useCurrentFrame();

  // Heartbeat rhythm - fast double pulse
  const beatCycle = frame % 30;
  const beat1 = interpolate(beatCycle, [0, 3, 6], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const beat2 = interpolate(beatCycle, [8, 11, 14], [0, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const beatPulse = (beat1 + beat2) * intensity;

  return (
    <div
      style={{
        position: "absolute",
        left: width / 2 - 200,
        top: height / 2 - 200,
        width: 400,
        height: 400,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color}${Math.round(beatPulse * 20)
          .toString(16)
          .padStart(2, "0")} 0%, transparent 70%)`,
        transform: `scale(${1 + beatPulse * 0.3})`,
        pointerEvents: "none"
      }}
    />
  );
};

/**
 * ScanlineInterference - Animated scanlines that intensify with tension
 */
const ScanlineInterference: React.FC<{
  intensity: number;
  height: number;
}> = ({ intensity, height }) => {
  const frame = useCurrentFrame();

  if (intensity < 0.1) return null;

  // Moving scanline bands
  const scanOffset = (frame * 3) % 20;
  const glitchBands = [];

  for (let i = 0; i < 3; i++) {
    const bandY = (scanOffset + i * 80 + noise2D(`band-${i}`, frame * 0.1, i) * 40) % height;
    const bandHeight = 2 + random(`band-h-${i}-${Math.floor(frame / 5)}`) * 6 * intensity;
    const bandOpacity = 0.1 + random(`band-o-${i}-${Math.floor(frame / 3)}`) * 0.2 * intensity;

    glitchBands.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: bandY,
          height: bandHeight,
          background: `linear-gradient(90deg, transparent, rgba(255,255,255,${bandOpacity}), transparent)`,
          pointerEvents: "none"
        }}
      />
    );
  }

  return <>{glitchBands}</>;
};

/**
 * MassiveCounter - A dramatically impactful counter for the "Hours" variant
 *
 * ENHANCED Features:
 * - HUGE centered font (280px default)
 * - Color progression: amber -> orange -> red
 * - Chromatic aberration as tension builds
 * - Digit glitching with random character flickers
 * - Screen shake with organic noise
 * - Heartbeat pulse synced to count cadence
 * - Scanline interference for tension
 * - Spark particles flying off at key moments
 * - Multiple PulseRings explode at completion
 * - Label appears AFTER counter lands
 */
export const MassiveCounter: React.FC<MassiveCounterProps> = ({
  targetValue,
  accentColor,
  duration = 70,
  x = 0,
  y = 0,
  scale: layoutScale = 1,
  rotate: layoutRotate = 0,
  opacity: layoutOpacity = 1,
  fontSize = 280,
  labelFontSize = 18,
  glowIntensity = 1
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Count up with dramatic easing - fast start, slows at end
  const countProgress = interpolate(frame, [15, 15 + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });

  const currentValue = Math.round(countProgress * targetValue);
  const countComplete = currentValue >= targetValue;

  // Entrance scale animation
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 }
  });
  const entranceScale = interpolate(entranceProgress, [0, 1], [0.5, 1]);

  // Screen shake when counter hits target - organic noise-based shake
  const shakeStartFrame = 15 + duration;
  const shakeFrame = frame - shakeStartFrame;
  const isShaking = countComplete && shakeFrame >= 0 && shakeFrame < 15;

  // Enhanced shake with multiple frequencies
  const shakeDecay = isShaking ? Math.max(0, 1 - shakeFrame / 15) : 0;
  const shakeX = isShaking
    ? (noise2D("shake-x", shakeFrame * 0.5, 0) * 20 +
        noise2D("shake-x-fast", shakeFrame * 1.5, 0) * 8) *
      shakeDecay
    : 0;
  const shakeY = isShaking
    ? (noise2D("shake-y", 0, shakeFrame * 0.5) * 15 +
        noise2D("shake-y-fast", 0, shakeFrame * 1.5) * 6) *
      shakeDecay
    : 0;
  const shakeRotation = isShaking ? noise2D("shake-rot", shakeFrame * 0.3, 0) * 3 * shakeDecay : 0;

  // Color progression: amber -> orange -> red
  const dangerProgress = interpolate(
    currentValue,
    [0, targetValue * 0.5, targetValue * 0.9, targetValue],
    [0, 0.3, 0.7, 1],
    { extrapolateRight: "clamp" }
  );

  // Smooth color interpolation
  const getCounterColor = () => {
    if (dangerProgress < 0.5) {
      return accentColor; // Amber
    } else if (dangerProgress < 0.85) {
      return "#FF8C00"; // Dark orange
    } else {
      return colors.errorRed;
    }
  };

  const counterColor = getCounterColor();

  // Chromatic aberration intensity increases with danger
  const chromaIntensity = interpolate(dangerProgress, [0.5, 1], [0, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Glitch intensity for digit flickering
  const glitchIntensity = interpolate(dangerProgress, [0.3, 0.9, 1], [0, 0.15, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Glow intensity increases as counter rises
  const baseGlow = interpolate(countProgress, [0, 1], [20, 80]) * glowIntensity;
  const finalGlow = countComplete ? baseGlow * 1.8 : baseGlow;

  // Scanline interference intensity
  const scanlineIntensity = interpolate(dangerProgress, [0.4, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Heartbeat pulse intensity
  const heartbeatIntensity = interpolate(dangerProgress, [0.2, 0.8], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Label fade in AFTER counter lands
  const labelDelay = shakeStartFrame + 10;
  const labelProgress = spring({
    frame: frame - labelDelay,
    fps,
    config: { damping: 200 }
  });
  const labelOpacity = interpolate(labelProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const labelY = interpolate(labelProgress, [0, 1], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Pulse rings at completion
  const showPulseRings = countComplete && shakeFrame >= 0;

  // Spark particles - emit during counting in danger zone
  const sparkFrames = [50, 55, 60, 65, 70, 75, 80];
  const showSparks = dangerProgress > 0.5;

  // Format number with glitch effect
  const displayValue = `${currentValue}+`;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        transform: makeTransform([
          translateX(x + shakeX),
          translateY(y + shakeY),
          scale(layoutScale * entranceScale),
          rotate(layoutRotate + shakeRotation)
        ]),
        opacity: layoutOpacity
      }}
    >
      {/* Heartbeat pulse background */}
      <HeartbeatPulse
        intensity={heartbeatIntensity}
        color={counterColor}
        width={width}
        height={height}
      />

      {/* Pulse rings behind counter */}
      {showPulseRings && (
        <>
          <PulseRing
            centerX={width / 2}
            centerY={height / 2}
            color={counterColor}
            maxRadius={350}
            startFrame={shakeStartFrame}
            duration={50}
          />
          <PulseRing
            centerX={width / 2}
            centerY={height / 2}
            color={counterColor}
            maxRadius={450}
            startFrame={shakeStartFrame + 5}
            duration={60}
          />
          <PulseRing
            centerX={width / 2}
            centerY={height / 2}
            color={counterColor}
            maxRadius={550}
            startFrame={shakeStartFrame + 10}
            duration={70}
          />
          <PulseRing
            centerX={width / 2}
            centerY={height / 2}
            color={colors.errorRed}
            maxRadius={650}
            startFrame={shakeStartFrame + 15}
            duration={80}
          />
        </>
      )}

      {/* Spark particles */}
      {showSparks &&
        sparkFrames.map((sparkStart, i) => (
          <SparkParticle
            key={i}
            id={i}
            startFrame={sparkStart}
            color={counterColor}
            originX={width / 2 + (random(`spark-ox-${i}`) - 0.5) * 100}
            originY={height / 2 + (random(`spark-oy-${i}`) - 0.5) * 60}
          />
        ))}

      {/* Main counter number with chromatic aberration */}
      <ChromaticAberration intensity={chromaIntensity}>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize,
            fontWeight: 500,
            lineHeight: 1,
            color: counterColor,
            textShadow: `
              0 0 ${finalGlow}px ${counterColor}80,
              0 0 ${finalGlow * 1.5}px ${counterColor}40,
              0 0 ${finalGlow * 2}px ${counterColor}20,
              0 0 ${finalGlow * 3}px ${counterColor}10
            `,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "-0.02em",
            position: "relative"
          }}
        >
          {displayValue.split("").map((char, i) => (
            <GlitchDigit
              key={i}
              digit={char}
              frame={frame}
              glitchIntensity={glitchIntensity}
              color={counterColor}
              fontSize={fontSize}
            />
          ))}
        </div>
      </ChromaticAberration>

      {/* Scanline interference overlay */}
      <ScanlineInterference intensity={scanlineIntensity} height={height} />

      {/* Label below - appears after counter lands */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: labelFontSize,
          textTransform: "uppercase",
          letterSpacing: "0.3em",
          color: colors.mutedForeground,
          marginTop: 20,
          opacity: labelOpacity,
          transform: `translateY(${labelY}px)`
        }}
      >
        hours/week wasted
      </div>

      {/* Accent underline with glow */}
      <div
        style={{
          width: interpolate(entranceProgress, [0, 1], [0, 260]),
          height: 3,
          background: `linear-gradient(90deg, transparent, ${counterColor}, transparent)`,
          marginTop: 24,
          opacity: labelOpacity,
          boxShadow: `0 0 20px ${counterColor}60`
        }}
      />

      {/* Impact flash on completion */}
      {isShaking && shakeFrame < 5 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at center, ${colors.errorRed}40 0%, transparent 60%)`,
            opacity: interpolate(shakeFrame, [0, 5], [0.8, 0], { extrapolateRight: "clamp" }),
            pointerEvents: "none"
          }}
        />
      )}
    </div>
  );
};
