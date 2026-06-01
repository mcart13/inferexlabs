import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { LinkedInChurnAdProps } from "../../schemas/linkedInChurnAd";
import { HookScene } from "./scenes/HookScene";
import { PainScene } from "./scenes/PainScene";
import { PromiseScene } from "./scenes/PromiseScene";
import { CTAScene } from "./scenes/CTAScene";

// Frame timing (exactly 450 frames = 15 seconds)
// Using TransitionSeries with 15-frame transitions
// Net visible: Hook 90f, Pain 120f, Promise 150f, CTA 90f = 450f
const TIMING = {
  transitionFrames: 15,
  // Sequence durations (add transition overlap to preceding sequences)
  hookDuration: 90 + 15, // 105 frames
  painDuration: 120 + 15, // 135 frames
  promiseDuration: 150 + 15, // 165 frames
  ctaDuration: 90 // 90 frames (last scene, no trailing transition)
};

export const LinkedInChurnAd: React.FC<LinkedInChurnAdProps> = ({
  hook,
  pain,
  promise,
  cta,
  accentColor,
  primaryColor,
  backgroundColor,
  textColor,
  logoPath,
  layout
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <TransitionSeries>
        {/* Scene 1: Hook (0-3s, net 90 frames) */}
        <TransitionSeries.Sequence durationInFrames={TIMING.hookDuration}>
          <HookScene
            headline={hook.headline}
            emphasisWord={hook.emphasisWord}
            showGauge={hook.showGauge}
            accentColor={accentColor}
            backgroundColor={backgroundColor}
            primaryColor={primaryColor}
            textColor={textColor}
            logoPath={logoPath}
            layout={layout.hook}
            logoLayout={layout.global.logo}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TIMING.transitionFrames })}
        />

        {/* Scene 2: Pain (3-7s, net 120 frames) */}
        <TransitionSeries.Sequence durationInFrames={TIMING.painDuration}>
          <PainScene
            line1={pain.line1}
            line1Emphasis={pain.line1Emphasis}
            line2={pain.line2}
            line2Emphasis={pain.line2Emphasis}
            toolCount={pain.toolCount}
            accentColor={accentColor}
            backgroundColor={backgroundColor}
            primaryColor={primaryColor}
            textColor={textColor}
            logoPath={logoPath}
            layout={layout.pain}
            logoLayout={layout.global.logo}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TIMING.transitionFrames })}
        />

        {/* Scene 3: Promise (7-12s, net 150 frames) */}
        <TransitionSeries.Sequence durationInFrames={TIMING.promiseDuration}>
          <PromiseScene
            line1={promise.line1}
            line1Emphasis={promise.line1Emphasis}
            line2={promise.line2}
            line2Emphasis={promise.line2Emphasis}
            accentColor={accentColor}
            backgroundColor={backgroundColor}
            primaryColor={primaryColor}
            textColor={textColor}
            logoPath={logoPath}
            layout={layout.promise}
            logoLayout={layout.global.logo}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({
            config: { damping: 30 },
            durationInFrames: TIMING.transitionFrames
          })}
        />

        {/* Scene 4: CTA (12-15s, net 90 frames) */}
        <TransitionSeries.Sequence durationInFrames={TIMING.ctaDuration}>
          <CTAScene
            preText={cta.preText}
            headline={cta.headline}
            buttonText={cta.buttonText}
            brandName={cta.brandName}
            url={cta.url}
            accentColor={accentColor}
            backgroundColor={backgroundColor}
            primaryColor={primaryColor}
            textColor={textColor}
            logoPath={logoPath}
            layout={layout.cta}
            logoLayout={layout.global.logo}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
