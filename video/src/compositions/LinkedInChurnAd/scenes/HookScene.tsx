import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing
} from "remotion";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { colors } from "../../../lib/colors";
import { fonts } from "../../../lib/fonts";
import { SAFE_PADDING } from "../constants";
import {
  FilmGrain,
  FloatingParticles,
  GradientBackground,
  GridBackground,
  NoiseOverlay,
  ScanlineOverlay,
  Vignette
} from "../../../components/Background";
import { LogoBadge } from "../../../components/BrandBadge";
import { buildLayoutTransform, type LayoutTransform } from "../../../components/Layout";

// ============ GLITCH FRAGMENT ============
// Creates chromatic aberration glitch effect on text
const GlitchText: React.FC<{
  children: React.ReactNode;
  intensity: number;
  style?: React.CSSProperties;
}> = ({ children, intensity, style }) => {
  const frame = useCurrentFrame();

  // Glitch offset using noise for organic feel
  const glitchX = noise2D("glitch-x", frame * 0.5, 0) * intensity * 12;
  const glitchY = noise2D("glitch-y", frame * 0.5, 1) * intensity * 4;

  // Chromatic aberration offsets
  const redOffset = intensity * 4;
  const blueOffset = intensity * -4;

  if (intensity < 0.01) {
    return <span style={style}>{children}</span>;
  }

  return (
    <span style={{ position: "relative", display: "inline-block", ...style }}>
      {/* Red channel - offset left */}
      <span
        style={{
          position: "absolute",
          left: redOffset,
          top: 0,
          color: "#ff0000",
          mixBlendMode: "screen",
          opacity: intensity * 0.7,
          transform: `translate(${glitchX * 0.5}px, ${glitchY}px)`
        }}
      >
        {children}
      </span>
      {/* Blue channel - offset right */}
      <span
        style={{
          position: "absolute",
          left: blueOffset,
          top: 0,
          color: "#0066ff",
          mixBlendMode: "screen",
          opacity: intensity * 0.7,
          transform: `translate(${-glitchX * 0.5}px, ${-glitchY}px)`
        }}
      >
        {children}
      </span>
      {/* Main text */}
      <span style={{ position: "relative", transform: `translate(${glitchX}px, ${glitchY}px)` }}>
        {children}
      </span>
    </span>
  );
};

// ============ ALARM PULSE RING ============
const AlarmRing: React.FC<{
  delay: number;
  color: string;
  maxSize: number;
}> = ({ delay, color, maxSize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ringProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 40 }
  });

  const size = interpolate(ringProgress, [0, 1], [100, maxSize]);
  const opacity = interpolate(ringProgress, [0, 0.3, 1], [0, 0.6, 0]);
  const strokeWidth = interpolate(ringProgress, [0, 1], [4, 1]);

  if (ringProgress <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: size,
        height: size,
        transform: "translate(-50%, -50%)",
        border: `${strokeWidth}px solid ${color}`,
        borderRadius: "50%",
        opacity,
        pointerEvents: "none"
      }}
    />
  );
};

// ============ DANGER PARTICLES ============
const DangerParticles: React.FC<{
  count: number;
  color: string;
  active: boolean;
}> = ({ count, color, active }) => {
  const frame = useCurrentFrame();

  if (!active) return null;

  const particles = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const speed = 2 + (i % 3);
    const baseRadius = 80;
    const expandRadius = baseRadius + frame * speed;
    const opacity = interpolate(frame, [0, 15, 40], [0, 0.8, 0], {
      extrapolateRight: "clamp"
    });

    const x = Math.cos(angle) * expandRadius;
    const y = Math.sin(angle) * expandRadius;
    const size = 4 + (i % 4) * 2;

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: size,
          height: size,
          backgroundColor: color,
          borderRadius: "50%",
          transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
          opacity,
          boxShadow: `0 0 ${size * 2}px ${color}`
        }}
      />
    );
  });

  return <>{particles}</>;
};

// ============ MASSIVE COUNTER ============
const MassiveCounter: React.FC<{
  maxValue: number;
  duration: number;
  dangerColor: string;
  textColor: string;
  fontSize: number;
  prefix?: string;
  suffix?: string;
}> = ({ maxValue, duration, dangerColor, textColor, fontSize, prefix = "$", suffix = "K" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Counter animation with dramatic easeOut curve
  const counterProgress = interpolate(frame, [0, duration], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic)
  });

  // Value with dramatic slowdown at the end
  const counterValue = Math.round(counterProgress * maxValue);

  // Determine danger state
  const dangerThreshold = maxValue * 0.7;
  const isApproachingDanger = counterValue > dangerThreshold * 0.5;
  const isInDanger = counterValue > dangerThreshold;
  const isAtMax = counterValue >= maxValue;

  // Color transition: cream → amber → red
  const dangerLevel = interpolate(counterValue, [0, dangerThreshold, maxValue], [0, 0.5, 1], {
    extrapolateRight: "clamp"
  });

  const getColor = () => {
    if (dangerLevel < 0.3) return textColor;
    if (dangerLevel < 0.7) {
      // Transition to amber
      return colors.amber;
    }
    return dangerColor;
  };

  // Glitch intensity increases with danger
  const glitchIntensity = isInDanger
    ? interpolate(dangerLevel, [0.5, 1], [0, 1], { extrapolateLeft: "clamp" }) *
      (0.5 + noise2D("glitch-burst", frame * 0.3, 0) * 0.5)
    : 0;

  // Scale pop when hitting max
  const maxPopProgress = spring({
    frame: frame - duration,
    fps,
    config: { damping: 8, stiffness: 200 }
  });

  const scaleValue = isAtMax ? 1 + maxPopProgress * 0.08 - maxPopProgress * 0.05 : 1;

  // Shake effect when in danger
  const shakeX = isInDanger ? noise2D("shake-x", frame * 0.8, 0) * dangerLevel * 8 : 0;
  const shakeY = isInDanger ? noise2D("shake-y", frame * 0.8, 1) * dangerLevel * 4 : 0;

  // Text shadow intensity
  const shadowIntensity = interpolate(dangerLevel, [0, 0.5, 1], [0, 0.3, 0.8]);
  const shadowColor = dangerLevel > 0.5 ? dangerColor : colors.amber;

  return (
    <div
      style={{
        transform: makeTransform([translateX(shakeX), translateY(shakeY), scale(scaleValue)]),
        display: "flex",
        alignItems: "baseline",
        justifyContent: "center"
      }}
    >
      <GlitchText
        intensity={glitchIntensity}
        style={{
          fontFamily: fonts.serif,
          fontSize,
          fontWeight: 400,
          color: getColor(),
          letterSpacing: "-0.02em",
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          textShadow:
            shadowIntensity > 0
              ? `0 0 ${60 * shadowIntensity}px ${shadowColor}80, 0 0 ${120 * shadowIntensity}px ${shadowColor}40`
              : "none"
        }}
      >
        {prefix}
        {counterValue.toLocaleString()}
        {suffix}
      </GlitchText>
    </div>
  );
};

// ============ ANIMATED LABEL ============
const AnimatedLabel: React.FC<{
  text: string;
  delay: number;
  color: string;
  fontSize: number;
}> = ({ text, delay, color, fontSize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 25, stiffness: 100 }
  });

  const y = interpolate(progress, [0, 1], [30, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        fontFamily: fonts.mono,
        fontSize,
        color,
        textTransform: "uppercase",
        letterSpacing: "0.25em",
        opacity,
        transform: `translateY(${y}px)`
      }}
    >
      {text}
    </div>
  );
};

// ============ TYPEWRITER TEXT ============
// Inspired by RevelationText styling - types out characters one by one
const TypewriterText: React.FC<{
  text: string;
  emphasisWord: string;
  emphasisColor: string;
  textColor: string;
  delay: number;
  fontSize: number;
  charsPerFrame?: number;
}> = ({ text, emphasisWord, emphasisColor, textColor, delay, fontSize, charsPerFrame = 0.8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate how many characters to show based on frame
  const localFrame = Math.max(0, frame - delay);
  const charsToShow = Math.floor(localFrame * charsPerFrame);
  const visibleText = text.slice(0, charsToShow);
  const isTypingComplete = charsToShow >= text.length;

  // Container fade in
  const containerOpacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Cursor blink (visible during typing, then blinks after)
  const cursorVisible = isTypingComplete
    ? Math.floor(frame * 0.1) % 2 === 0 // Blink when done
    : true; // Solid while typing

  // Find if emphasis word is fully visible
  const emphasisLower = emphasisWord.toLowerCase();
  const textLower = text.toLowerCase();
  const emphasisStart = textLower.indexOf(emphasisLower);
  const emphasisEnd = emphasisStart + emphasisWord.length;
  const isEmphasisFullyVisible = charsToShow >= emphasisEnd;

  // Glow pulse on emphasis word (like RevelationText)
  const glowIntensity = isEmphasisFullyVisible ? 0.6 + Math.sin(frame * 0.12) * 0.2 : 0;

  // Render text with emphasis highlighting
  const renderText = () => {
    if (emphasisStart === -1) {
      return <span>{visibleText}</span>;
    }

    const beforeEmphasis = visibleText.slice(0, emphasisStart);
    const emphasisVisible = visibleText.slice(emphasisStart, Math.min(charsToShow, emphasisEnd));
    const afterEmphasis = charsToShow > emphasisEnd ? visibleText.slice(emphasisEnd) : "";

    return (
      <>
        <span>{beforeEmphasis}</span>
        {emphasisVisible.length > 0 && (
          <span
            style={{
              color: emphasisColor,
              position: "relative",
              display: "inline",
              textShadow: isEmphasisFullyVisible
                ? `0 0 ${30 * glowIntensity}px ${emphasisColor}, 0 0 ${60 * glowIntensity}px ${emphasisColor}40`
                : "none"
            }}
          >
            {emphasisVisible}
          </span>
        )}
        <span>{afterEmphasis}</span>
      </>
    );
  };

  return (
    <div
      style={{
        opacity: containerOpacity,
        textAlign: "center",
        position: "relative"
      }}
    >
      <span
        style={{
          fontFamily: fonts.serif,
          fontSize,
          color: textColor,
          lineHeight: 1.2,
          letterSpacing: "-0.01em"
        }}
      >
        {renderText()}
        {/* Blinking cursor */}
        <span
          style={{
            display: "inline-block",
            width: 3,
            height: fontSize * 0.8,
            backgroundColor: emphasisColor,
            marginLeft: 4,
            verticalAlign: "middle",
            opacity: cursorVisible ? 1 : 0,
            boxShadow: `0 0 10px ${emphasisColor}80`
          }}
        />
      </span>
    </div>
  );
};

// ============ MAIN HOOK SCENE ============
export const HookScene: React.FC<{
  headline: string;
  emphasisWord: string;
  showGauge: boolean;
  accentColor: string;
  backgroundColor: string;
  primaryColor: string;
  textColor: string;
  logoPath: string;
  layout: {
    headline: LayoutTransform;
    gauge: LayoutTransform;
    orbit: LayoutTransform;
  };
  logoLayout: LayoutTransform;
}> = ({ headline, emphasisWord, accentColor, backgroundColor, primaryColor, textColor }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: "hidden"
      }}
    >
      {/* Subtle background */}
      <GradientBackground backgroundColor={backgroundColor} primaryColor={primaryColor} />
      <GridBackground opacity={0.06} />

      {/* ========== CENTERED TYPEWRITER TEXT ========== */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: SAFE_PADDING
        }}
      >
        <TypewriterText
          text={headline}
          emphasisWord={emphasisWord}
          emphasisColor={accentColor}
          textColor={textColor}
          delay={5}
          fontSize={56}
          charsPerFrame={1.0}
        />
      </div>

      {/* Subtle cinematic overlays */}
      <Vignette intensity={0.4} />
      <NoiseOverlay seed="hook-noise" opacity={0.02} />
      <FilmGrain opacity={0.025} />
    </AbsoluteFill>
  );
};
