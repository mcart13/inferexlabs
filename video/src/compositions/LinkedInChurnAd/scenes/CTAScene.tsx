import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { fitTextOnNLines } from "@remotion/layout-utils";
import { colors } from "../../../lib/colors";
import { fonts } from "../../../lib/fonts";
import { SAFE_PADDING } from "../constants";
import {
  FilmGrain,
  FloatingParticles,
  GradientBackground,
  GridBackground,
  LightSweep,
  NoiseOverlay,
  ScanlineOverlay,
  Vignette
} from "../../../components/Background";
import { HighlightedText } from "../../../components/KineticText";
import { ButtonShine, SceneCamera } from "../../../components/Motion";
import { HexagonBadge } from "../../../components/Tiles";
import { LottiePulse } from "../../../components/LottiePulse";
import { LottieAsset } from "../../../components/LottieAsset";
import { buildLayoutTransform, type LayoutTransform } from "../../../components/Layout";

export const CTAScene: React.FC<{
  preText: string;
  headline: string;
  buttonText: string;
  brandName: string;
  url: string;
  accentColor: string;
  backgroundColor: string;
  primaryColor: string;
  textColor: string;
  logoPath: string;
  layout: {
    orbit: LayoutTransform;
    blueprintCard: LayoutTransform;
    successBadge: LayoutTransform;
    preText: LayoutTransform;
    headline: LayoutTransform;
    button: LayoutTransform;
    footer: LayoutTransform;
    contentStack: { gap: number };
  };
  logoLayout: LayoutTransform;
}> = ({
  preText,
  headline,
  buttonText,
  brandName,
  url,
  accentColor,
  backgroundColor,
  primaryColor,
  textColor,
  logoPath,
  layout,
  logoLayout
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // Staggered entrances
  const preTextProgress = spring({
    frame,
    fps,
    config: { damping: 30, stiffness: 100 }
  });

  const headlineProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 30, stiffness: 100 }
  });

  const buttonProgress = spring({
    frame: frame - 18,
    fps,
    config: { damping: 20, stiffness: 150 }
  });

  const footerProgress = spring({
    frame: frame - 28,
    fps,
    config: { damping: 30, stiffness: 100 }
  });

  // Blueprint card mock
  const cardProgress = spring({
    frame: frame - 5,
    fps,
    config: { damping: 25, stiffness: 120 }
  });
  const badgeProgress = spring({
    frame: frame - 18,
    fps,
    config: { damping: 20, stiffness: 140 }
  });

  // Glow pulse on button using noise for organic feel
  const glowPulse = 0.7 + noise2D("glow-pulse", frame * 0.05, 0) * 0.3;

  // Document card subtle float
  const cardFloat = noise2D("card-float", frame * 0.02, 0) * 3;

  const headlineFit = fitTextOnNLines({
    text: headline,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.serif,
    fontWeight: 400,
    maxFontSize: 56,
    validateFontIsLoaded: false
  });
  const headlineEmphasis = headline.includes("Blueprint") ? "Blueprint" : "";

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        justifyContent: "center",
        alignItems: "center",
        padding: SAFE_PADDING
      }}
    >
      <GradientBackground backgroundColor={backgroundColor} primaryColor={primaryColor} />

      <GridBackground opacity={0.08} animate={false} />
      <FloatingParticles count={12} seed="cta" />
      <LightSweep color={accentColor} startFrame={10} duration={70} angle={-10} />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "26%",
          transform: buildLayoutTransform({ x: -210, y: -210, scale: 1, rotate: 0 }, layout.orbit),
          opacity: 0.25 * layout.orbit.opacity,
          mixBlendMode: "screen"
        }}
      >
        <LottiePulse src="lottie/orbit.json" size={420} opacity={0.3} />
      </div>

      {/* Blueprint document card */}
      <div
        style={{
          position: "absolute",
          top: "22%",
          left: "50%",
          transform: buildLayoutTransform(
            {
              x: -140,
              y: -80 + cardFloat,
              scale: interpolate(cardProgress, [0, 1], [0.9, 1]),
              rotate: 0
            },
            layout.blueprintCard
          ),
          opacity: interpolate(cardProgress, [0, 1], [0, 1]) * layout.blueprintCard.opacity,
          perspective: "1000px"
        }}
      >
        <div
          style={{
            width: 280,
            height: 160,
            backgroundColor: colors.surfaceElevated,
            borderRadius: 12,
            border: `1px solid ${colors.border}`,
            boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${accentColor}10`,
            display: "flex",
            flexDirection: "column",
            padding: 24,
            gap: 12
          }}
        >
          {/* Document header with hexagon badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8
            }}
          >
            <HexagonBadge size={14} color={accentColor} />
            <div
              style={{
                height: 3,
                width: 80,
                backgroundColor: colors.border,
                borderRadius: 2
              }}
            />
          </div>
          {/* Content lines with animated reveal */}
          {[0.9, 0.7, 0.8, 0.5].map((w, i) => {
            const lineProgress = spring({
              frame: frame - 10 - i * 4,
              fps,
              config: { damping: 30, stiffness: 100 }
            });

            return (
              <div
                key={i}
                style={{
                  height: 3,
                  width: `${w * 100 * lineProgress}%`,
                  backgroundColor: colors.muted,
                  borderRadius: 2,
                  marginLeft: i > 0 ? 16 : 0
                }}
              />
            );
          })}
          <div
            style={{
              marginTop: "auto",
              display: "flex",
              gap: 8
            }}
          >
            <div
              style={{
                width: 40,
                height: 20,
                borderRadius: 4,
                backgroundColor: accentColor + "40"
              }}
            />
            <div
              style={{
                width: 40,
                height: 20,
                borderRadius: 4,
                backgroundColor: colors.muted
              }}
            />
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: "22%",
          left: "50%",
          transform: buildLayoutTransform(
            {
              x: 80,
              y: -120,
              scale: interpolate(badgeProgress, [0, 1], [0.8, 1]),
              rotate: 0
            },
            layout.successBadge
          ),
          opacity: interpolate(badgeProgress, [0, 1], [0, 0.9]) * layout.successBadge.opacity,
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.4))"
        }}
      >
        <LottieAsset src="lottie/success.json" size={86} opacity={0.9} />
      </div>

      {/* Main content */}
      <SceneCamera intensity={0.6}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: layout.contentStack.gap,
            marginTop: 100
          }}
        >
          {/* Pre-text */}
          <div
            style={{
              opacity: interpolate(preTextProgress, [0, 1], [0, 1]) * layout.preText.opacity,
              transform: buildLayoutTransform(
                { x: 0, y: interpolate(preTextProgress, [0, 1], [20, 0]), scale: 1, rotate: 0 },
                layout.preText
              )
            }}
          >
            <span
              style={{
                fontFamily: fonts.mono,
                fontSize: 18,
                color: accentColor,
                textTransform: "uppercase",
                letterSpacing: "0.25em"
              }}
            >
              {preText}
            </span>
          </div>

          {/* Main headline */}
          <div
            style={{
              opacity: interpolate(headlineProgress, [0, 1], [0, 1]) * layout.headline.opacity,
              transform: buildLayoutTransform(
                { x: 0, y: interpolate(headlineProgress, [0, 1], [25, 0]), scale: 1, rotate: 0 },
                layout.headline
              ),
              textAlign: "center",
              maxWidth: 800
            }}
          >
            <HighlightedText
              text={headlineFit.lines.join(" ")}
              emphasis={headlineEmphasis}
              emphasisColor={accentColor}
              baseStyle={{
                fontFamily: fonts.serif,
                fontSize: headlineFit.fontSize,
                color: textColor,
                lineHeight: 1.15,
                letterSpacing: "-0.02em"
              }}
            />
          </div>

          {/* CTA Button */}
          <div
            style={{
              opacity: interpolate(buttonProgress, [0, 1], [0, 1]) * layout.button.opacity,
              transform: buildLayoutTransform(
                {
                  x: 0,
                  y: interpolate(buttonProgress, [0, 1], [15, 0]),
                  scale: interpolate(buttonProgress, [0, 1], [0.9, 1]),
                  rotate: 0
                },
                layout.button
              ),
              marginTop: 16
            }}
          >
            <div
              style={{
                position: "relative",
                padding: "18px 48px",
                borderRadius: 8
              }}
            >
              {/* Button background with glow */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: accentColor,
                  borderRadius: 8,
                  boxShadow: `0 0 ${40 * glowPulse}px ${accentColor}50, 0 4px 20px rgba(0,0,0,0.3)`
                }}
              />
              <ButtonShine color={colors.foreground} />
              <span
                style={{
                  position: "relative",
                  fontFamily: fonts.sans,
                  fontSize: 22,
                  fontWeight: 600,
                  color: colors.background,
                  letterSpacing: "0.02em"
                }}
              >
                {buttonText}
              </span>
            </div>
          </div>
        </div>
      </SceneCamera>

      {/* Footer: brand + URL */}
      <div
        style={{
          position: "absolute",
          bottom: SAFE_PADDING + 20,
          left: SAFE_PADDING,
          right: SAFE_PADDING,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: interpolate(footerProgress, [0, 1], [0, 0.7]) * layout.footer.opacity,
          transform: buildLayoutTransform({ x: 0, y: 0, scale: 1, rotate: 0 }, layout.footer)
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12
          }}
        >
          <Img
            src={staticFile(logoPath)}
            style={{
              width: 28,
              height: 28,
              objectFit: "contain"
            }}
          />
          <span
            style={{
              fontFamily: fonts.serif,
              fontSize: 20,
              color: textColor
            }}
          >
            {brandName}
          </span>
        </div>
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 16,
            color: colors.mutedForeground,
            letterSpacing: "0.1em"
          }}
        >
          {url}
        </span>
      </div>

      <Vignette intensity={0.3} />
      <NoiseOverlay seed="cta-noise" opacity={0.02} />
      <ScanlineOverlay opacity={0.02} />
      <FilmGrain opacity={0.025} />
    </AbsoluteFill>
  );
};
