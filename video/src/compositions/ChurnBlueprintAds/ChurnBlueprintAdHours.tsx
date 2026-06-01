import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { z } from "zod";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { brand } from "../../brand/brand";
import { SAFE_PADDING } from "../LinkedInChurnAd/constants";
import {
  FilmGrain,
  GradientBackground,
  GridBackground,
  NoiseOverlay,
  ScanlineOverlay,
  Vignette
} from "../../components/Background";
import { SceneCamera } from "../../components/Motion";
import {
  MassiveCounter,
  DestructionTransition,
  AssemblyAnimation,
  ReliefCTA
} from "./HoursVariant";

// Schema with Remotion Studio controls
export const churnBlueprintAdHoursSchema = z.object({
  counterTarget: z.number().default(20).describe("Counter target value"),
  solutionText: z.string().default("Automate churn risk scoring from real signals").describe("Solution text after destruction"),
  ctaHeadline: z.string().default("Free Technical Blueprint").describe("CTA card headline"),
  ctaSubheadline: z.string().default("B2B SaaS Churn Prediction").describe("CTA card subheadline"),
  ctaButtonText: z.string().default("Download").describe("CTA button label"),
  ctaUrl: z.string().default("inferexlabs.com/churn-blueprint").describe("URL display"),
  primaryColor: z.string().default(brand.primaryColor).describe("Primary brand color"),
  accentColor: z.string().default(brand.accentColor).describe("Accent color"),
  backgroundColor: z.string().default(brand.backgroundColor).describe("Background color")
});

export type ChurnBlueprintAdHoursProps = z.infer<typeof churnBlueprintAdHoursSchema>;

export const churnBlueprintAdHoursDefaults: ChurnBlueprintAdHoursProps = {
  counterTarget: 20,
  solutionText: "Automate churn risk scoring from real signals",
  ctaHeadline: "Free Technical Blueprint",
  ctaSubheadline: "B2B SaaS Churn Prediction",
  ctaButtonText: "Download",
  ctaUrl: "inferexlabs.com/churn-blueprint",
  primaryColor: brand.primaryColor,
  accentColor: brand.accentColor,
  backgroundColor: brand.backgroundColor
};

/**
 * ChurnBlueprintAdHours - The DRAMATIC "20+ Hours Wasted" LinkedIn Ad
 *
 * A scroll-stopping emotional journey that makes viewers FEEL the pain of wasted time.
 *
 * STRUCTURE (15s @ 30fps = 450 frames):
 *
 * SECTION 1 (0-3s, frames 0-90): THE DEVASTATING COUNTER
 * - MassiveCounter: HUGE 280px counter counting to 20
 * - Color progression: amber -> orange -> RED
 * - Screen shake at completion
 * - Multiple PulseRings explode outward
 * - "hours/week wasted" label appears AFTER counter lands
 *
 * SECTION 2 (3-7s, frames 90-210): THE DESTRUCTION
 * - "Spreadsheet" card starts centered
 * - Card CRACKS with animated SVG crack lines
 * - Card EXPLODES into particles
 * - While debris clears: solution text fades in
 *
 * SECTION 3 (7-11s, frames 210-330): THE REBIRTH
 * - System card ASSEMBLES piece by piece
 * - Data flow with SignalDot trails INTO the system
 * - Integration logos appear with satisfying pop
 *
 * SECTION 4 (11-15s, frames 330-450): THE RELIEF CTA
 * - Shift from chaos to calm
 * - Blueprint card assembles elegantly
 * - CTA button with shine + pulsing glow
 * - URL fades in
 */
export const ChurnBlueprintAdHours: React.FC<ChurnBlueprintAdHoursProps> = ({
  counterTarget,
  solutionText,
  ctaHeadline,
  ctaSubheadline,
  ctaButtonText,
  ctaUrl,
  primaryColor,
  accentColor,
  backgroundColor
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Section timing (in frames at 30fps for 15s video = 450 frames)
  const SECTION_1_END = 90;      // 0-3s
  const SECTION_2_END = 210;     // 3-7s
  const SECTION_3_END = 330;     // 7-11s
  // Section 4: 330-450 (11-15s)

  // Section opacity calculations with crossfade
  const section1Opacity = interpolate(
    frame,
    [0, 10, SECTION_1_END - 15, SECTION_1_END],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const section2Opacity = interpolate(
    frame,
    [SECTION_1_END - 10, SECTION_1_END + 10, SECTION_2_END - 15, SECTION_2_END],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const section3Opacity = interpolate(
    frame,
    [SECTION_2_END - 10, SECTION_2_END + 10, SECTION_3_END - 15, SECTION_3_END],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const section4Opacity = interpolate(
    frame,
    [SECTION_3_END - 10, SECTION_3_END + 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      {/* Background layers */}
      <GradientBackground backgroundColor={backgroundColor} primaryColor={primaryColor} />
      <GridBackground opacity={0.08} />

      {/* SECTION 1: THE DEVASTATING COUNTER (0-3s) */}
      <Sequence from={0} durationInFrames={SECTION_1_END + 15}>
        <AbsoluteFill style={{ opacity: section1Opacity }}>
          <SceneCamera intensity={0.5}>
            <MassiveCounter
              targetValue={counterTarget}
              accentColor={accentColor}
              duration={70}
              fontSize={280}
              labelFontSize={18}
              glowIntensity={1.2}
            />
          </SceneCamera>
        </AbsoluteFill>
      </Sequence>

      {/* SECTION 2: THE DESTRUCTION (3-7s) */}
      <Sequence from={SECTION_1_END - 10} durationInFrames={SECTION_2_END - SECTION_1_END + 25}>
        <AbsoluteFill style={{ opacity: section2Opacity }}>
          <DestructionTransition
            accentColor={accentColor}
            solutionText={solutionText}
            cardWidth={300}
            cardHeight={90}
            crackDelay={20}
            explodeDelay={45}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SECTION 3: THE REBIRTH (7-11s) */}
      <Sequence from={SECTION_2_END - 10} durationInFrames={SECTION_3_END - SECTION_2_END + 25}>
        <AbsoluteFill style={{ opacity: section3Opacity }}>
          <AssemblyAnimation
            accentColor={accentColor}
            cardWidth={320}
            cardHeight={110}
            integrationGap={20}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SECTION 4: THE RELIEF CTA (11-15s) */}
      <Sequence from={SECTION_3_END - 10}>
        <AbsoluteFill style={{ opacity: section4Opacity }}>
          <ReliefCTA
            accentColor={accentColor}
            headline={ctaHeadline}
            subheadline={ctaSubheadline}
            ctaText={ctaButtonText}
            url={ctaUrl}
            cardWidth={340}
            cardHeight={200}
            buttonPadding={20}
            glowIntensity={1.2}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Post-processing effects */}
      <Vignette intensity={0.5} />
      <NoiseOverlay seed="hours-dramatic" />
      <ScanlineOverlay opacity={0.025} />
      <FilmGrain opacity={0.035} />
    </AbsoluteFill>
  );
};
