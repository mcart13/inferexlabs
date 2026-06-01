import React from "react";
import { useCurrentFrame, useVideoConfig, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";

/**
 * Audio Design System for LinkedInChurnAd
 *
 * This module provides programmatic audio generation using the Web Audio API.
 * Since Remotion renders frame-by-frame, we use a different approach:
 * - Pre-generate audio files or use royalty-free sounds
 * - Layer multiple Audio components with precise timing
 *
 * For production, replace these with professionally produced sound effects.
 */

// Timing constants (in frames at 30fps)
const SCENE_TIMING = {
  hook: { start: 0, end: 90 },
  hookToPain: { start: 90, end: 105 },
  pain: { start: 105, end: 225 },
  painToPromise: { start: 225, end: 240 },
  promise: { start: 240, end: 390 },
  promiseToCta: { start: 390, end: 405 },
  cta: { start: 405, end: 450 }
};

// Sound effect trigger frames
const SFX_TRIGGERS = {
  // Hook scene
  gaugeAppear: 15,
  headlineReveal: 20,
  wrongWordGlitch: 60,
  underlineWipe: 50,

  // Pain scene
  toolTile1: 113,
  toolTile2: 121,
  toolTile3: 129,
  toolTile4: 137,
  toolTile5: 145,
  line1Reveal: 120,
  line2Reveal: 150,

  // Promise scene
  modelCardAppear: 250,
  crmAppear: 320,
  playbookAppear: 328,
  lineConnect1: 310,
  lineConnect2: 318,

  // CTA scene
  blueprintCardAppear: 410,
  preTextReveal: 405,
  headlineReveal2: 413,
  buttonAppear: 423,
  buttonPulseLoop: 435
};

/**
 * Ambient Drone Layer
 * Subtle low-frequency hum that builds tension
 */
export const AmbientDrone: React.FC<{ volume?: number }> = ({ volume = 0.15 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Fade in over first 1s, sustain, fade out over last 0.5s
  const droneVolume = interpolate(
    frame,
    [0, fps * 1, durationInFrames - fps * 0.5, durationInFrames],
    [0, volume, volume, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return <Audio src={staticFile("audio/ambient-drone.mp3")} volume={droneVolume} loop />;
};

/**
 * Transition Whoosh
 * Plays during scene transitions
 */
export const TransitionWhoosh: React.FC<{
  startFrame: number;
  volume?: number;
  pitch?: number;
}> = ({ startFrame, volume = 0.3, pitch = 1 }) => {
  return (
    <Sequence from={startFrame} durationInFrames={30}>
      <Audio src={staticFile("audio/whoosh.mp3")} volume={volume} toneFrequency={pitch} />
    </Sequence>
  );
};

/**
 * UI Pop Sound
 * Short percussive sound for element reveals
 */
export const UIPop: React.FC<{
  startFrame: number;
  volume?: number;
  pitch?: number;
}> = ({ startFrame, volume = 0.25, pitch = 1 }) => {
  return (
    <Sequence from={startFrame} durationInFrames={15}>
      <Audio src={staticFile("audio/pop.mp3")} volume={volume} toneFrequency={pitch} />
    </Sequence>
  );
};

/**
 * Glitch Sound
 * Digital distortion for the "wrong" word emphasis
 */
export const GlitchSound: React.FC<{
  startFrame: number;
  volume?: number;
}> = ({ startFrame, volume = 0.4 }) => {
  return (
    <Sequence from={startFrame} durationInFrames={20}>
      <Audio src={staticFile("audio/glitch.mp3")} volume={volume} />
    </Sequence>
  );
};

/**
 * Line Draw Sound
 * Subtle swoosh for underline wipes and connecting lines
 */
export const LineDrawSound: React.FC<{
  startFrame: number;
  volume?: number;
  pitch?: number;
}> = ({ startFrame, volume = 0.2, pitch = 1 }) => {
  return (
    <Sequence from={startFrame} durationInFrames={20}>
      <Audio
        src={staticFile("audio/swoosh.mp3")}
        volume={volume}
        toneFrequency={pitch}
        playbackRate={1.5}
      />
    </Sequence>
  );
};

/**
 * Button Click Sound
 * Satisfying click for CTA
 */
export const ButtonClickSound: React.FC<{
  startFrame: number;
  volume?: number;
}> = ({ startFrame, volume = 0.35 }) => {
  return (
    <Sequence from={startFrame} durationInFrames={15}>
      <Audio src={staticFile("audio/click.mp3")} volume={volume} />
    </Sequence>
  );
};

/**
 * Success Chime
 * Positive sound for the promise scene resolution
 */
export const SuccessChime: React.FC<{
  startFrame: number;
  volume?: number;
}> = ({ startFrame, volume = 0.3 }) => {
  return (
    <Sequence from={startFrame} durationInFrames={45}>
      <Audio
        src={staticFile("audio/chime.mp3")}
        volume={(f) =>
          interpolate(f, [0, 10, 45], [0, volume, volume * 0.3], {
            extrapolateRight: "clamp"
          })
        }
      />
    </Sequence>
  );
};

/**
 * Main Audio Layer Component
 * Combines all audio elements with precise timing
 */
export const AudioLayer: React.FC<{ masterVolume?: number }> = ({ masterVolume = 1 }) => {
  return (
    <>
      {/* Background ambient */}
      <AmbientDrone volume={0.12 * masterVolume} />

      {/* Scene transitions */}
      <TransitionWhoosh startFrame={SCENE_TIMING.hookToPain.start} volume={0.25 * masterVolume} />
      <TransitionWhoosh
        startFrame={SCENE_TIMING.painToPromise.start}
        volume={0.28 * masterVolume}
        pitch={1.1}
      />
      <TransitionWhoosh
        startFrame={SCENE_TIMING.promiseToCta.start}
        volume={0.3 * masterVolume}
        pitch={0.9}
      />

      {/* Hook scene sounds */}
      <UIPop startFrame={SFX_TRIGGERS.gaugeAppear} volume={0.2 * masterVolume} pitch={1.2} />
      <UIPop startFrame={SFX_TRIGGERS.headlineReveal} volume={0.25 * masterVolume} />
      <GlitchSound startFrame={SFX_TRIGGERS.wrongWordGlitch} volume={0.35 * masterVolume} />
      <LineDrawSound startFrame={SFX_TRIGGERS.underlineWipe} volume={0.15 * masterVolume} />

      {/* Pain scene sounds - staggered tool tiles */}
      <UIPop startFrame={SFX_TRIGGERS.toolTile1} volume={0.15 * masterVolume} pitch={1.3} />
      <UIPop startFrame={SFX_TRIGGERS.toolTile2} volume={0.15 * masterVolume} pitch={1.25} />
      <UIPop startFrame={SFX_TRIGGERS.toolTile3} volume={0.15 * masterVolume} pitch={1.2} />
      <UIPop startFrame={SFX_TRIGGERS.toolTile4} volume={0.15 * masterVolume} pitch={1.15} />
      <UIPop startFrame={SFX_TRIGGERS.toolTile5} volume={0.15 * masterVolume} pitch={1.1} />
      <LineDrawSound
        startFrame={SFX_TRIGGERS.line1Reveal}
        volume={0.18 * masterVolume}
        pitch={1.1}
      />
      <LineDrawSound
        startFrame={SFX_TRIGGERS.line2Reveal}
        volume={0.18 * masterVolume}
        pitch={0.95}
      />

      {/* Promise scene sounds */}
      <UIPop startFrame={SFX_TRIGGERS.modelCardAppear} volume={0.3 * masterVolume} pitch={0.9} />
      <LineDrawSound startFrame={SFX_TRIGGERS.lineConnect1} volume={0.2 * masterVolume} />
      <LineDrawSound
        startFrame={SFX_TRIGGERS.lineConnect2}
        volume={0.2 * masterVolume}
        pitch={1.05}
      />
      <UIPop startFrame={SFX_TRIGGERS.crmAppear} volume={0.2 * masterVolume} pitch={1.15} />
      <UIPop startFrame={SFX_TRIGGERS.playbookAppear} volume={0.2 * masterVolume} pitch={1.2} />
      <SuccessChime startFrame={330} volume={0.25 * masterVolume} />

      {/* CTA scene sounds */}
      <UIPop
        startFrame={SFX_TRIGGERS.blueprintCardAppear}
        volume={0.25 * masterVolume}
        pitch={1.1}
      />
      <UIPop startFrame={SFX_TRIGGERS.headlineReveal2} volume={0.22 * masterVolume} />
      <ButtonClickSound startFrame={SFX_TRIGGERS.buttonAppear} volume={0.35 * masterVolume} />
    </>
  );
};

export default AudioLayer;
