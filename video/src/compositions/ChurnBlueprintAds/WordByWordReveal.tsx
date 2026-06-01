import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing
} from "remotion";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateY, scale, rotate } from "@remotion/animation-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";

/**
 * WordByWordReveal - Dramatic word-by-word text reveal
 *
 * Features:
 * - Each word reveals with spring physics
 * - "lying" word gets special danger treatment (red color, shake)
 * - Subtle noise-based micro-movements
 * - Works with headline text split into words
 */

type WordByWordRevealProps = {
  text: string;
  localFrame: number;
  fontSize?: number;
  lineHeight?: number;
  maxWidth?: number;
  accentColor?: string;
  dangerWord?: string;
};

export const WordByWordReveal: React.FC<WordByWordRevealProps> = ({
  text,
  localFrame,
  fontSize = 56,
  lineHeight = 1.15,
  maxWidth = 700,
  accentColor = colors.amber,
  dangerWord = "lying"
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = text.split(" ");

  // Calculate timing - each word gets ~4-6 frames
  const framesPerWord = 5;
  const totalRevealFrames = words.length * framesPerWord;

  return (
    <div
      style={{
        fontFamily: fonts.serif,
        fontSize,
        lineHeight,
        color: colors.cream,
        maxWidth,
        textAlign: "center",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: `0 ${fontSize * 0.25}px`
      }}
    >
      {words.map((word, index) => {
        const wordDelay = index * framesPerWord;

        // Spring entrance for each word
        const entranceProgress = spring({
          frame: localFrame - wordDelay,
          fps,
          config: { damping: 15, stiffness: 150 }
        });

        // Word visibility
        const opacity = interpolate(entranceProgress, [0, 1], [0, 1]);
        const yOffset = interpolate(entranceProgress, [0, 1], [20, 0]);
        const wordScale = interpolate(entranceProgress, [0, 1], [0.8, 1]);

        // Check if this is the danger word
        const isDanger = word.toLowerCase().replace(/[.,!?]/g, "") === dangerWord.toLowerCase();

        // Danger word gets special treatment
        let dangerShake = 0;
        let dangerScale = 1;
        let wordColor: string = colors.foreground;

        if (isDanger && entranceProgress > 0.8) {
          // Shake effect after word appears
          const shakeFrame = localFrame - wordDelay - 15;
          if (shakeFrame > 0 && shakeFrame < 15) {
            dangerShake = Math.sin(shakeFrame * 1.5) * (15 - shakeFrame) * 0.3;
            dangerScale = 1 + Math.sin(shakeFrame * 0.8) * 0.05;
          }
          wordColor = colors.errorRed;
        }

        // Subtle noise drift for organic feel
        const noiseDrift = noise2D(`word-${index}`, frame * 0.01, index) * 1.5 * entranceProgress;

        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              opacity,
              color: wordColor,
              textShadow: isDanger && entranceProgress > 0.8
                ? `0 0 20px ${colors.errorRed}60`
                : undefined,
              transform: makeTransform([
                translateY(yOffset + noiseDrift),
                scale(wordScale * dangerScale),
                rotate(dangerShake)
              ]),
              transformOrigin: "center bottom"
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

/**
 * HighlightedText - Text with animated highlighting effect
 *
 * Highlights specific words with an underline and optional background
 */

type HighlightedTextProps = {
  text: string;
  highlightWords: string[];
  localFrame: number;
  fontSize?: number;
  accentColor?: string;
};

export const HighlightedText: React.FC<HighlightedTextProps> = ({
  text,
  highlightWords,
  localFrame,
  fontSize = 28,
  accentColor = colors.amber
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = text.split(" ");

  // Entrance animation for whole container
  const containerProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 100 }
  });

  return (
    <div
      style={{
        fontFamily: fonts.sans,
        fontSize,
        lineHeight: 1.5,
        color: colors.mutedForeground,
        opacity: interpolate(containerProgress, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(containerProgress, [0, 1], [15, 0])}px)`,
        display: "flex",
        flexWrap: "wrap",
        gap: `0 ${fontSize * 0.25}px`
      }}
    >
      {words.map((word, index) => {
        const cleanWord = word.toLowerCase().replace(/[.,!?:+]/g, "");
        const isHighlighted = highlightWords.some(hw =>
          cleanWord.includes(hw.toLowerCase())
        );

        // Stagger highlight appearance
        const highlightDelay = 10 + index * 2;
        const highlightProgress = spring({
          frame: localFrame - highlightDelay,
          fps,
          config: { damping: 20, stiffness: 180 }
        });

        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              position: "relative",
              color: isHighlighted && highlightProgress > 0.5 ? colors.cream : colors.mutedForeground,
              fontWeight: isHighlighted ? 500 : 400
            }}
          >
            {word}
            {/* Animated underline for highlighted words */}
            {isHighlighted && (
              <span
                style={{
                  position: "absolute",
                  bottom: -2,
                  left: 0,
                  height: 2,
                  width: `${interpolate(highlightProgress, [0, 1], [0, 100])}%`,
                  backgroundColor: accentColor,
                  borderRadius: 1
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};
