import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateY, scale, rotate } from "@remotion/animation-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { PulseRing, ButtonShine } from "../../components/Motion";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

/**
 * PremiumEndCard - Sophisticated end card with call-to-action
 *
 * Features:
 * - Blueprint title with subtle glow/pulse
 * - CTA button with ButtonShine sweep effect
 * - PulseRing expanding behind button
 * - URL fades in elegantly
 * - Overall feeling: premium, professional, action-oriented
 */

type PremiumEndCardProps = {
  title: string;
  subtitle?: string;
  ctaText: string;
  url: string;
  accentColor: string;
  localFrame: number;
  layout: {
    endCard: LayoutTransform;
    ctaButton: LayoutTransform;
    url: LayoutTransform;
    textStack: { gap: number };
  };
};

export const PremiumEndCard: React.FC<PremiumEndCardProps> = ({
  title,
  subtitle,
  ctaText,
  url,
  accentColor,
  localFrame,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Title entrance - smooth spring
  const titleProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 100 }
  });

  // Subtitle entrance - slightly delayed
  const subtitleProgress = spring({
    frame: localFrame - 10,
    fps,
    config: { damping: 20, stiffness: 100 }
  });

  // CTA button entrance - more delayed, snappier
  const ctaDelay = 20;
  const ctaProgress = spring({
    frame: localFrame - ctaDelay,
    fps,
    config: { damping: 12, stiffness: 180 }
  });

  // URL entrance - last to appear
  const urlDelay = 30;
  const urlProgress = spring({
    frame: localFrame - urlDelay,
    fps,
    config: { damping: 25, stiffness: 100 }
  });

  // Title glow pulse
  const titleGlow = 0.15 + Math.sin(frame * 0.06) * 0.1;

  // Subtle floating for organic feel
  const floatY = noise2D("endcard-float", frame * 0.008, 0) * 3;

  // CTA button dimensions for pulse ring
  const buttonWidth = ctaText.length * 12 + 60;
  const buttonHeight = 52;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: layout.textStack.gap + 12,
        opacity: layout.endCard.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: floatY, scale: 1, rotate: 0 },
          layout.endCard
        )
      }}
    >
      {/* Title with glow */}
      <div
        style={{
          opacity: interpolate(titleProgress, [0, 1], [0, 1]),
          transform: makeTransform([
            translateY(interpolate(titleProgress, [0, 1], [25, 0])),
            scale(interpolate(titleProgress, [0, 1], [0.95, 1]))
          ])
        }}
      >
        <h2
          style={{
            fontFamily: fonts.serif,
            fontSize: 42,
            color: colors.cream,
            textAlign: "center",
            lineHeight: 1.2,
            margin: 0,
            textShadow: `0 0 40px ${accentColor}${Math.round(titleGlow * 255).toString(16).padStart(2, "0")}`
          }}
        >
          {title}
        </h2>
      </div>

      {/* Subtitle */}
      {subtitle && subtitle.trim().length > 0 && (
        <div
          style={{
            opacity: interpolate(subtitleProgress, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(subtitleProgress, [0, 1], [15, 0])}px)`
          }}
        >
          <p
            style={{
              fontFamily: fonts.sans,
              fontSize: 22,
              color: colors.mutedForeground,
              textAlign: "center",
              lineHeight: 1.4,
              margin: 0
            }}
          >
            {subtitle}
          </p>
        </div>
      )}

      {/* CTA Button with effects */}
      <div
        style={{
          position: "relative",
          marginTop: 16,
          opacity: interpolate(ctaProgress, [0, 1], [0, 1]),
          transform: buildLayoutTransform(
            {
              x: 0,
              y: interpolate(ctaProgress, [0, 1], [20, 0]),
              scale: interpolate(ctaProgress, [0, 1], [0.9, 1]),
              rotate: 0
            },
            layout.ctaButton
          )
        }}
      >
        {/* Pulse ring behind button */}
        {ctaProgress > 0.8 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: buttonWidth + 100,
              height: buttonHeight + 100,
              pointerEvents: "none"
            }}
          >
            <PulseRing
              centerX={(buttonWidth + 100) / 2}
              centerY={(buttonHeight + 100) / 2}
              color={accentColor}
              maxRadius={80}
              startFrame={0}
              duration={90}
            />
          </div>
        )}

        {/* Button */}
        <div
          style={{
            position: "relative",
            background: accentColor,
            color: colors.background,
            padding: "16px 36px",
            fontFamily: fonts.mono,
            fontSize: 14,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            borderRadius: 4,
            boxShadow: `0 0 30px ${accentColor}50, 0 4px 20px rgba(0,0,0,0.3)`,
            overflow: "hidden"
          }}
        >
          {ctaText}

          {/* Shine effect */}
          {ctaProgress > 0.9 && <ButtonShine color={colors.cream} />}
        </div>
      </div>

      {/* URL */}
      <div
        style={{
          marginTop: 8,
          opacity: interpolate(urlProgress, [0, 1], [0, 1]) * layout.url.opacity,
          transform: buildLayoutTransform(
            {
              x: 0,
              y: interpolate(urlProgress, [0, 1], [10, 0]),
              scale: 1,
              rotate: 0
            },
            layout.url
          )
        }}
      >
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 13,
            color: colors.mutedForeground,
            letterSpacing: "0.15em"
          }}
        >
          {url}
        </span>
      </div>
    </div>
  );
};
