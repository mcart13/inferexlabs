import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fitTextOnNLines } from "@remotion/layout-utils";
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
import { HighlightedText } from "../../../components/KineticText";
import { SceneCamera } from "../../../components/Motion";
import { ManualWorkIcon } from "../../../components/ManualWorkIcon";
import { LottieAsset } from "../../../components/LottieAsset";
import { buildLayoutTransform, type LayoutTransform } from "../../../components/Layout";

export const PainScene: React.FC<{
  line1: string;
  line1Emphasis: string;
  line2: string;
  line2Emphasis: string;
  toolCount: number;
  accentColor: string;
  backgroundColor: string;
  primaryColor: string;
  textColor: string;
  logoPath: string;
  layout: {
    scatter: LayoutTransform;
    line1: LayoutTransform;
    line2: LayoutTransform;
    textStack: { gap: number };
    manualIcon: LayoutTransform;
  };
  logoLayout: LayoutTransform;
}> = ({
  line1,
  line1Emphasis,
  line2,
  line2Emphasis,
  toolCount,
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
  const line1Progress = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  const line2Progress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 }
  });

  // Underline animations
  const underline1Progress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 20, stiffness: 80 }
  });

  const underline2Progress = spring({
    frame: frame - 50,
    fps,
    config: { damping: 20, stiffness: 80 }
  });

  const line1Fit = fitTextOnNLines({
    text: line1,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.serif,
    fontWeight: 400,
    maxFontSize: 52,
    validateFontIsLoaded: false
  });

  const line2Fit = fitTextOnNLines({
    text: line2,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.sans,
    fontWeight: 400,
    maxFontSize: 32,
    validateFontIsLoaded: false
  });

  const scatterScale = 0.85 + Math.min(toolCount, 8) * 0.03;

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
      <GridBackground opacity={0.1} />
      <FloatingParticles count={18} seed="pain" />

      <SceneCamera intensity={0.7}>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "44%",
            transform: buildLayoutTransform(
              { x: -360, y: -40, scale: scatterScale, rotate: 0 },
              layout.scatter
            ),
            opacity: interpolate(frame, [0, 20], [0, 0.65]),
            mixBlendMode: "screen",
            filter: "blur(0.2px)"
          }}
        >
          <LottieAsset
            src="lottie/scattered.json"
            size={720}
            opacity={0.7 * layout.scatter.opacity}
          />
        </div>

        {/* Text lines */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: layout.textStack.gap,
            zIndex: 10
          }}
        >
          <div
            style={{
              opacity: interpolate(line1Progress, [0, 1], [0, 1]) * layout.line1.opacity,
              transform: buildLayoutTransform(
                { x: 0, y: interpolate(line1Progress, [0, 1], [40, 0]), scale: 1, rotate: 0 },
                layout.line1
              ),
              textAlign: "center"
            }}
          >
            <HighlightedText
              text={line1Fit.lines.join(" ")}
              emphasis={line1Emphasis}
              emphasisColor={accentColor}
              baseStyle={{
                fontFamily: fonts.serif,
                fontSize: line1Fit.fontSize,
                color: textColor,
                lineHeight: 1.2
              }}
              showUnderline={true}
              underlineProgress={underline1Progress}
            />
          </div>

          <div
            style={{
              opacity: interpolate(line2Progress, [0, 1], [0, 1]) * layout.line2.opacity,
              transform: buildLayoutTransform(
                { x: 0, y: interpolate(line2Progress, [0, 1], [30, 0]), scale: 1, rotate: 0 },
                layout.line2
              ),
              textAlign: "center"
            }}
          >
            <HighlightedText
              text={line2Fit.lines.join(" ")}
              emphasis={line2Emphasis}
              emphasisColor={accentColor}
              baseStyle={{
                fontFamily: fonts.sans,
                fontSize: line2Fit.fontSize,
                color: colors.mutedForeground,
                lineHeight: 1.4
              }}
              showUnderline={true}
              underlineProgress={underline2Progress}
            />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: SAFE_PADDING + 40,
            right: SAFE_PADDING + 20,
            opacity: interpolate(line2Progress, [0, 1], [0, 0.8]) * layout.manualIcon.opacity,
            transform: buildLayoutTransform({ x: 0, y: 10, scale: 1, rotate: 0 }, layout.manualIcon)
          }}
        >
          <ManualWorkIcon accentColor={accentColor} />
        </div>
      </SceneCamera>

      <LogoBadge logoPath={logoPath} opacity={0.5} layout={logoLayout} />
      <Vignette intensity={0.4} />
      <NoiseOverlay seed="pain-noise" />
      <ScanlineOverlay opacity={0.025} />
      <FilmGrain opacity={0.03} />
    </AbsoluteFill>
  );
};
