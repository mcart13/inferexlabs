import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateY, scale } from "@remotion/animation-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { PulseRing } from "../../components/Motion";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

type WordProps = {
  word: string;
  index: number;
  accentColor: string;
  isSpecial?: boolean;
  delay: number;
};

const AnimatedWord: React.FC<WordProps> = ({
  word,
  index,
  accentColor,
  isSpecial = false,
  delay
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wordSpring = spring({
    frame,
    fps,
    delay,
    config: isSpecial
      ? { damping: 12, stiffness: 100 } // Bouncy for special
      : { damping: 200 } // Smooth for normal
  });

  const y = interpolate(wordSpring, [0, 1], [30, 0]);
  const opacity = interpolate(wordSpring, [0, 1], [0, 1]);
  const wordScale = interpolate(wordSpring, [0, 1], [0.8, 1]);

  // Special "60" treatment - pulsing glow
  const glowIntensity = isSpecial && wordSpring > 0.9
    ? 0.6 + Math.sin(frame * 0.12) * 0.2
    : 0;

  const specialScale = isSpecial && wordSpring > 0.9
    ? 1 + Math.sin(frame * 0.08) * 0.02
    : 1;

  return (
    <span
      style={{
        display: "inline-block",
        opacity,
        transform: makeTransform([
          translateY(y),
          scale(wordScale * specialScale)
        ]),
        color: isSpecial ? accentColor : colors.foreground,
        textShadow: isSpecial && glowIntensity > 0
          ? `0 0 ${30 * glowIntensity}px ${accentColor}, 0 0 ${60 * glowIntensity}px ${accentColor}40`
          : "none",
        marginRight: 16,
        position: "relative"
      }}
    >
      {word}
    </span>
  );
};

export type RevelationTextProps = {
  mainText: string;
  emphasisText: string;
  accentColor: string;
  layout: LayoutTransform;
};

export const RevelationText: React.FC<RevelationTextProps> = ({
  mainText,
  emphasisText,
  accentColor,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  const mainWords = mainText.split(" ");
  const emphasisWords = emphasisText.split(" ");

  // Find "60" or similar numbers in emphasis text
  const specialWordIndex = emphasisWords.findIndex(w => /^\d+/.test(w));

  // Calculate center for pulse ring
  const pulseX = width / 2;
  const pulseY = height / 2 + 40;

  // Background data visualization - subtle floating dots
  const dots = React.useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      x: 100 + (i % 5) * 160,
      y: 80 + Math.floor(i / 5) * 120,
      size: 3 + (i % 3),
      speed: 0.015 + (i % 4) * 0.005
    }));
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: containerSpring * layout.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerSpring, [0, 1], [20, 0]), scale: 1, rotate: 0 },
          layout
        )
      }}
    >
      {/* Subtle background data visualization */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.15
        }}
      >
        {dots.map((dot, i) => {
          const offsetY = noise2D(`dot-y-${i}`, frame * dot.speed, i) * 20;
          const offsetX = noise2D(`dot-x-${i}`, frame * dot.speed, i + 100) * 15;
          const dotOpacity = 0.4 + noise2D(`dot-o-${i}`, frame * 0.02, i) * 0.3;

          return (
            <circle
              key={i}
              cx={dot.x + offsetX}
              cy={dot.y + offsetY}
              r={dot.size}
              fill={accentColor}
              opacity={dotOpacity}
            />
          );
        })}
        {/* Connecting lines between some dots */}
        {dots.slice(0, 12).map((dot, i) => {
          if (i % 3 !== 0) return null;
          const nextDot = dots[(i + 1) % dots.length];
          const lineOpacity = interpolate(frame, [10 + i * 3, 25 + i * 3], [0, 0.2], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });

          return (
            <line
              key={`line-${i}`}
              x1={dot.x}
              y1={dot.y}
              x2={nextDot.x}
              y2={nextDot.y}
              stroke={accentColor}
              strokeWidth={1}
              opacity={lineOpacity}
              strokeDasharray="4 4"
            />
          );
        })}
      </svg>

      {/* Main text - "Most churn is predictable" */}
      <div
        style={{
          fontFamily: fonts.serif,
          fontSize: 64,
          lineHeight: 1.2,
          textAlign: "center",
          marginBottom: 24
        }}
      >
        {mainWords.map((word, i) => (
          <AnimatedWord
            key={i}
            word={word}
            index={i}
            accentColor={accentColor}
            delay={i * 6}
          />
        ))}
      </div>

      {/* Emphasis text - "60+ days early" */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 48,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          position: "relative"
        }}
      >
        {emphasisWords.map((word, i) => (
          <AnimatedWord
            key={i}
            word={word}
            index={i}
            accentColor={accentColor}
            isSpecial={i === specialWordIndex}
            delay={mainWords.length * 6 + 10 + i * 8}
          />
        ))}
      </div>

      {/* PulseRing emanating from the "60" */}
      <PulseRing
        centerX={pulseX}
        centerY={pulseY}
        color={accentColor}
        maxRadius={200}
        startFrame={mainWords.length * 6 + 10 + specialWordIndex * 8 + 15}
        duration={60}
      />
      {/* Second pulse ring with offset */}
      <PulseRing
        centerX={pulseX}
        centerY={pulseY}
        color={accentColor}
        maxRadius={160}
        startFrame={mainWords.length * 6 + 10 + specialWordIndex * 8 + 35}
        duration={60}
      />
    </div>
  );
};
