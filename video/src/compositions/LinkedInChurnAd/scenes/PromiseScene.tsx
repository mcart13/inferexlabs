import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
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
import { LogoBadge } from "../../../components/BrandBadge";
import { HighlightedText } from "../../../components/KineticText";
import { SceneCamera } from "../../../components/Motion";
import { LottiePulse } from "../../../components/LottiePulse";
import { LottieAsset } from "../../../components/LottieAsset";
import { buildLayoutTransform, type LayoutTransform } from "../../../components/Layout";

export const PromiseScene: React.FC<{
  line1: string;
  line1Emphasis: string;
  line2: string;
  line2Emphasis: string;
  accentColor: string;
  backgroundColor: string;
  primaryColor: string;
  textColor: string;
  logoPath: string;
  layout: {
    pulseLottie: LayoutTransform;
    pipelineLottie: LayoutTransform;
    modelCard: LayoutTransform;
    outputs: LayoutTransform;
    pipelineLogos: {
      salesforce: LayoutTransform & { size: number };
      zendesk: LayoutTransform & { size: number };
      stripe: LayoutTransform & { size: number };
      intercom: LayoutTransform & { size: number };
      amplitude: LayoutTransform & { size: number };
      snowflake: LayoutTransform & { size: number };
      ix: LayoutTransform & { size: number };
    };
    line1: LayoutTransform;
    line2: LayoutTransform;
    textStack: { gap: number };
  };
  logoLayout: LayoutTransform;
}> = ({
  line1,
  line1Emphasis,
  line2,
  line2Emphasis,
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

  // Text entrances
  const line1Progress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 }
  });

  const line2Progress = spring({
    frame: frame - 50,
    fps,
    config: { damping: 200 }
  });

  // Underline animations
  const underline1Progress = spring({
    frame: frame - 40,
    fps,
    config: { damping: 20, stiffness: 80 }
  });

  const underline2Progress = spring({
    frame: frame - 70,
    fps,
    config: { damping: 20, stiffness: 80 }
  });

  const pipelineProgress = spring({
    frame,
    fps,
    config: { damping: 25, stiffness: 120 }
  });
  const lottieSize = 520;
  // Increased from 12 to 40 so dots reach the IX logo before slide transitions
  const pipelineLeadFrames = 40;
  const pipelineFrame = frame + pipelineLeadFrames;
  const logoReveal = interpolate(pipelineFrame, [28, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const scaleX = lottieSize / 1920;
  const scaleY = lottieSize / 1080;
  const scale = Math.min(scaleX, scaleY);
  const offsetX = (lottieSize - 1920 * scale) / 2;
  const offsetY = (lottieSize - 1080 * scale) / 2;
  const posToPx = (x: number, y: number) => ({
    x: x * scale + offsetX,
    y: y * scale + offsetY
  });

  const pipelineLogos = [
    {
      key: "salesforce",
      src: "lottie/salesforce.svg",
      pos: posToPx(655.535, 433.178),
      layout: layout.pipelineLogos.salesforce
    },
    {
      key: "zendesk",
      src: "lottie/zendesk.svg",
      pos: posToPx(390.267, 285.768),
      layout: layout.pipelineLogos.zendesk
    },
    {
      key: "stripe",
      src: "lottie/stripe.svg",
      pos: posToPx(496.555, 434.116),
      layout: layout.pipelineLogos.stripe
    },
    {
      key: "intercom",
      src: "lottie/intercom.svg",
      pos: posToPx(186.017, 310.518),
      layout: layout.pipelineLogos.intercom
    },
    {
      key: "amplitude",
      src: "lottie/amplitude.svg",
      pos: posToPx(429.776, 526.848),
      layout: layout.pipelineLogos.amplitude
    },
    {
      key: "snowflake",
      src: "lottie/snowflake.svg",
      pos: posToPx(83.785, 405.428),
      layout: layout.pipelineLogos.snowflake
    }
  ];

  const pipelineCenter = {
    src: "lottie/ix.svg",
    pos: posToPx(572.704, 263.673),
    layout: layout.pipelineLogos.ix
  };

  const line1Fit = fitTextOnNLines({
    text: line1,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.serif,
    fontWeight: 400,
    maxFontSize: 42,
    validateFontIsLoaded: false
  });

  const line2Fit = fitTextOnNLines({
    text: line2,
    maxLines: 2,
    maxBoxWidth: width - SAFE_PADDING * 2,
    fontFamily: fonts.sans,
    fontWeight: 400,
    maxFontSize: 28,
    validateFontIsLoaded: false
  });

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
      <FloatingParticles count={22} seed="promise" />
      <LightSweep color={accentColor} startFrame={40} duration={80} angle={-12} />

      <SceneCamera intensity={0.85}>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "35%",
            transform: buildLayoutTransform(
              { x: -130, y: -130, scale: 1, rotate: 0 },
              layout.pulseLottie
            ),
            opacity: 0.5 * layout.pulseLottie.opacity,
            mixBlendMode: "screen",
            filter: "blur(0.2px)"
          }}
        >
          <LottiePulse size={260} opacity={0.5} />
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "35%",
            transform: buildLayoutTransform(
              { x: -170, y: -170, scale: 1, rotate: 0 },
              layout.pulseLottie
            ),
            opacity: 0.35 * layout.pulseLottie.opacity,
            mixBlendMode: "screen",
            filter: "blur(0.6px)"
          }}
        >
          <LottiePulse size={340} opacity={0.35} />
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "35%",
            transform: buildLayoutTransform(
              { x: -190, y: -190, scale: 1, rotate: 0 },
              layout.pulseLottie
            ),
            opacity: 0.25 * layout.pulseLottie.opacity,
            mixBlendMode: "screen"
          }}
        >
          <LottiePulse src="lottie/orbit.json" size={380} opacity={0.3} />
        </div>
        {/* Data pipeline Lottie (replaces model + outputs) */}
        <div
          style={{
            position: "absolute",
            top: "35%",
            left: "50%",
            transform: buildLayoutTransform(
              { x: -260, y: -210, scale: 1, rotate: 0 },
              layout.modelCard
            ),
            opacity: interpolate(pipelineProgress, [0, 1], [0, 1]) * layout.modelCard.opacity
          }}
        >
          <div
            style={{
              position: "relative",
              width: lottieSize,
              height: lottieSize,
              transform: buildLayoutTransform(
                { x: 0, y: 0, scale: 1, rotate: 0 },
                layout.pipelineLottie
              ),
              transformOrigin: "center center",
              opacity: layout.pipelineLottie.opacity
            }}
          >
            <Sequence from={-pipelineLeadFrames}>
              <LottieAsset src="lottie/data-pipeline.json" size={lottieSize} opacity={0.9} />
            </Sequence>
            {pipelineLogos.map((logo) => (
              <div
                key={logo.key}
                style={{
                  position: "absolute",
                  left: logo.pos.x,
                  top: logo.pos.y,
                  width: logo.layout.size,
                  height: logo.layout.size,
                  transform: `translate(-50%, -50%) translate(${logo.layout.x}px, ${logo.layout.y}px) scale(${logo.layout.scale}) rotate(${logo.layout.rotate}deg)`,
                  opacity: logo.layout.opacity * logoReveal,
                  transformOrigin: "center center",
                  filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.35))",
                  zIndex: 4
                }}
              >
                <Img
                  src={staticFile(logo.src)}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
            ))}
            <div
              style={{
                position: "absolute",
                left: pipelineCenter.pos.x,
                top: pipelineCenter.pos.y,
                width: pipelineCenter.layout.size,
                height: pipelineCenter.layout.size,
                transform: `translate(-50%, -50%) translate(${pipelineCenter.layout.x}px, ${pipelineCenter.layout.y}px) scale(${pipelineCenter.layout.scale}) rotate(${pipelineCenter.layout.rotate}deg)`,
                opacity: pipelineCenter.layout.opacity * logoReveal,
                transformOrigin: "center center",
                filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.45))",
                zIndex: 5
              }}
            >
              <Img
                src={staticFile(pipelineCenter.src)}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>
        </div>

        {/* Text lines at bottom */}
        <div
          style={{
            position: "absolute",
            bottom: SAFE_PADDING + 80,
            left: SAFE_PADDING,
            right: SAFE_PADDING,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: layout.textStack.gap
          }}
        >
          <div
            style={{
              opacity: interpolate(line1Progress, [0, 1], [0, 1]) * layout.line1.opacity,
              transform: buildLayoutTransform(
                { x: 0, y: interpolate(line1Progress, [0, 1], [30, 0]), scale: 1, rotate: 0 },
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
                { x: 0, y: interpolate(line2Progress, [0, 1], [20, 0]), scale: 1, rotate: 0 },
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
      </SceneCamera>

      <LogoBadge logoPath={logoPath} opacity={0.5} layout={logoLayout} />
      <Vignette intensity={0.35} />
      <NoiseOverlay seed="promise-noise" />
      <ScanlineOverlay opacity={0.025} />
      <FilmGrain opacity={0.03} />
    </AbsoluteFill>
  );
};
