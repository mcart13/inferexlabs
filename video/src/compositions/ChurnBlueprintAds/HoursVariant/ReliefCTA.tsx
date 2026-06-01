import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, random } from "remotion";
import { evolvePath } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { z } from "zod";
import { colors } from "../../../lib/colors";
import { fonts } from "../../../lib/fonts";
import { ButtonShine, PulseRing } from "../../../components/Motion";

// Schema for Remotion Studio controls
export const reliefCTASchema = z.object({
  accentColor: z.string().default("#FFBF00").describe("Accent color"),
  headline: z.string().default("Free Technical Blueprint").describe("CTA card headline"),
  subheadline: z.string().optional().describe("CTA card subheadline"),
  ctaText: z.string().default("Download").describe("CTA button text"),
  url: z.string().default("inferexlabs.com/churn-blueprint").describe("URL display"),
  x: z.number().default(0).describe("X offset in px"),
  y: z.number().default(0).describe("Y offset in px"),
  scale: z.number().default(1).describe("Scale multiplier"),
  rotate: z.number().default(0).describe("Rotation in degrees"),
  opacity: z.number().default(1).describe("Opacity (0-1)"),
  cardWidth: z.number().default(320).describe("Blueprint card width"),
  cardHeight: z.number().default(180).describe("Blueprint card height"),
  buttonPadding: z.number().default(18).describe("CTA button padding"),
  glowIntensity: z.number().default(1).describe("Button glow intensity")
});

export type ReliefCTAProps = {
  accentColor: string;
  headline: string;
  subheadline?: string;
  ctaText: string;
  url: string;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  cardWidth?: number;
  cardHeight?: number;
  buttonPadding?: number;
  glowIntensity?: number;
};

/**
 * Floating ambient particle for data visualization feel
 */
const AmbientParticle: React.FC<{
  id: number;
  color: string;
  centerX: number;
  centerY: number;
  radius: number;
}> = ({ id, color, centerX, centerY, radius }) => {
  const frame = useCurrentFrame();

  // Orbital motion with slight variation
  const speed = 0.02 + random(`particle-speed-${id}`) * 0.02;
  const offset = random(`particle-offset-${id}`) * Math.PI * 2;
  const verticalSpeed = 0.015 + random(`particle-vspeed-${id}`) * 0.01;

  const angle = frame * speed + offset;
  const x = centerX + Math.cos(angle) * radius * (0.8 + random(`particle-rx-${id}`) * 0.4);
  const y =
    centerY + Math.sin(angle * 0.7 + offset) * radius * 0.5 + Math.sin(frame * verticalSpeed) * 20;

  const size = 3 + random(`particle-size-${id}`) * 4;
  const opacity = 0.3 + Math.sin(frame * 0.08 + offset) * 0.2;

  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity,
        boxShadow: `0 0 ${size * 2}px ${color}60`,
        pointerEvents: "none"
      }}
    />
  );
};

/**
 * Typewriter effect for URL
 */
const TypewriterURL: React.FC<{
  url: string;
  startFrame: number;
  color: string;
}> = ({ url, startFrame, color }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  // Characters per frame (speed of typing)
  const charsPerFrame = 0.8;
  const visibleChars = Math.min(url.length, Math.floor(localFrame * charsPerFrame));

  // Cursor blink
  const cursorVisible = localFrame % 15 < 10 && visibleChars < url.length;

  // Cursor at end after complete
  const showFinalCursor =
    visibleChars >= url.length && (localFrame - url.length / charsPerFrame) % 30 < 15;

  return (
    <div
      style={{
        fontFamily: fonts.mono,
        fontSize: 14,
        color: colors.mutedForeground,
        letterSpacing: "0.1em",
        display: "flex",
        alignItems: "center"
      }}
    >
      <span>{url.slice(0, visibleChars)}</span>
      {(cursorVisible || showFinalCursor) && (
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: 16,
            background: color,
            marginLeft: 2,
            boxShadow: `0 0 8px ${color}`
          }}
        />
      )}
    </div>
  );
};

/**
 * Blueprint card with unfolding/assembling effect
 */
const BlueprintCard: React.FC<{
  accentColor: string;
  headline: string;
  subheadline?: string;
  width: number;
  height: number;
}> = ({ accentColor, headline, subheadline, width, height }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Card unfold animation - starts small and expands
  const unfoldProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1 }
  });

  // Horizontal unfold (like paper unfolding)
  const scaleX = interpolate(unfoldProgress, [0, 0.5, 1], [0.1, 0.8, 1], {
    extrapolateRight: "clamp"
  });

  // Vertical unfold slightly delayed
  const scaleY = interpolate(unfoldProgress, [0.2, 0.7, 1], [0.3, 0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Opacity follows unfold
  const cardOpacity = interpolate(unfoldProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp"
  });

  // Border draws in after unfold
  const borderDelay = 15;
  const borderProgress = spring({
    frame: frame - borderDelay,
    fps,
    config: { damping: 200 }
  });

  const borderPath = `M 0 0 L ${width} 0 L ${width} ${height} L 0 ${height} Z`;
  const borderEvolution = evolvePath(
    interpolate(borderProgress, [0, 1], [0, 1], { extrapolateRight: "clamp" }),
    borderPath
  );

  // Content fade in staggered
  const contentDelay = 25;
  const contentProgress = spring({
    frame: frame - contentDelay,
    fps,
    config: { damping: 200 }
  });

  const headlineDelay = 30;
  const headlineProgress = spring({
    frame: frame - headlineDelay,
    fps,
    config: { damping: 200 }
  });

  const subheadlineDelay = 38;
  const subheadlineProgress = spring({
    frame: frame - subheadlineDelay,
    fps,
    config: { damping: 200 }
  });

  // Corner accent animations with stagger
  const cornerSize = 24;
  const cornerDelay = 20;
  const cornerProgress = spring({
    frame: frame - cornerDelay,
    fps,
    config: { damping: 12, stiffness: 150 }
  });

  // Glow pulse after assembly
  const glowStartFrame = 45;
  const glowPulse =
    frame > glowStartFrame ? 0.3 + Math.sin((frame - glowStartFrame) * 0.1) * 0.15 : 0;

  // Breathing effect
  const breathingScale =
    frame > glowStartFrame ? 1 + Math.sin((frame - glowStartFrame) * 0.06) * 0.005 : 1;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        opacity: cardOpacity,
        transform: `scaleX(${scaleX}) scaleY(${scaleY}) scale(${breathingScale})`
      }}
    >
      {/* Background with gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(145deg, ${colors.surfaceElevated} 0%, ${colors.surface} 100%)`,
          boxShadow:
            glowPulse > 0
              ? `0 0 ${40 * glowPulse}px ${accentColor}30, 0 10px 40px rgba(0,0,0,0.4)`
              : `0 10px 40px rgba(0,0,0,0.4)`
        }}
      />

      {/* Animated border */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          pointerEvents: "none"
        }}
      >
        <path
          d={borderPath}
          fill="none"
          stroke={accentColor}
          strokeWidth={2}
          strokeDasharray={borderEvolution.strokeDasharray}
          strokeDashoffset={borderEvolution.strokeDashoffset}
          style={{
            filter: borderProgress > 0.5 ? `drop-shadow(0 0 4px ${accentColor}60)` : "none"
          }}
        />
      </svg>

      {/* Corner accents with dramatic pop */}
      {[
        { x: 0, y: 0, rotate: 0 },
        { x: width - cornerSize, y: 0, rotate: 90 },
        { x: 0, y: height - cornerSize, rotate: 270 },
        { x: width - cornerSize, y: height - cornerSize, rotate: 180 }
      ].map((corner, i) => {
        const individualCornerProgress = interpolate(
          cornerProgress,
          [i * 0.08, i * 0.08 + 0.3],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <svg
            key={i}
            style={{
              position: "absolute",
              left: corner.x,
              top: corner.y,
              width: cornerSize,
              height: cornerSize,
              opacity: individualCornerProgress,
              transform: `scale(${individualCornerProgress})`
            }}
          >
            <g transform={`rotate(${corner.rotate}, ${cornerSize / 2}, ${cornerSize / 2})`}>
              <path
                d={`M 0 0 L ${cornerSize * 0.4} 0 M 0 0 L 0 ${cornerSize * 0.4}`}
                stroke={accentColor}
                strokeWidth={2}
                fill="none"
                style={{
                  filter: `drop-shadow(0 0 4px ${accentColor})`
                }}
              />
            </g>
          </svg>
        );
      })}

      {/* Content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          padding: 28
        }}
      >
        {/* Document icon with pop */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 10,
            background: `${accentColor}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: contentProgress,
            transform: `scale(${interpolate(contentProgress, [0, 1], [0.5, 1])})`,
            boxShadow: contentProgress > 0.8 ? `0 0 20px ${accentColor}30` : "none"
          }}
        >
          <svg width={26} height={26} viewBox="0 0 24 24" fill="none">
            <path
              d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
              stroke={accentColor}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={80}
              strokeDashoffset={interpolate(contentProgress, [0, 1], [80, 0])}
            />
            <path
              d="M14 2V8H20"
              stroke={accentColor}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={20}
              strokeDashoffset={interpolate(contentProgress, [0.3, 1], [20, 0], {
                extrapolateLeft: "clamp"
              })}
            />
            <path
              d="M16 13H8M16 17H8M10 9H8"
              stroke={accentColor}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={30}
              strokeDashoffset={interpolate(contentProgress, [0.5, 1], [30, 0], {
                extrapolateLeft: "clamp"
              })}
            />
          </svg>
        </div>

        {/* Headline with slide-up */}
        <div
          style={{
            fontFamily: fonts.serif,
            fontSize: 28,
            color: colors.cream,
            textAlign: "center",
            lineHeight: 1.2,
            opacity: headlineProgress,
            transform: `translateY(${interpolate(headlineProgress, [0, 1], [15, 0])}px)`,
            textShadow: headlineProgress > 0.8 ? `0 0 30px ${accentColor}20` : "none"
          }}
        >
          {headline}
        </div>

        {/* Subheadline with delayed slide-up */}
        {subheadline && (
          <div
            style={{
              fontFamily: fonts.sans,
              fontSize: 14,
              color: colors.mutedForeground,
              textAlign: "center",
              opacity: subheadlineProgress,
              transform: `translateY(${interpolate(subheadlineProgress, [0, 1], [10, 0])}px)`
            }}
          >
            {subheadline}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * CTA Button with dramatic pop and effects
 */
const CTAButton: React.FC<{
  text: string;
  accentColor: string;
  padding: number;
  glowIntensity: number;
}> = ({ text, accentColor, padding, glowIntensity }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Button entrance with dramatic spring
  const buttonDelay = 40;
  const buttonProgress = spring({
    frame: frame - buttonDelay,
    fps,
    config: { damping: 10, stiffness: 150, mass: 0.8 }
  });

  const buttonScale = interpolate(buttonProgress, [0, 1], [0.6, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Overshoot bounce
  const overshoot =
    buttonProgress > 0.5
      ? 1 + Math.sin((buttonProgress - 0.5) * Math.PI * 5) * 0.06 * (1 - buttonProgress)
      : 1;

  // Landing micro-shake
  const isLanding = buttonProgress > 0.7 && buttonProgress < 0.95;
  const landingShake = isLanding
    ? noise2D("button-landing", (buttonProgress - 0.7) * 100, 0) * 2 * (0.95 - buttonProgress) * 4
    : 0;

  // Pulsing glow with heartbeat rhythm
  const glowActive = frame > buttonDelay + 25;
  const glowCycle = glowActive ? (frame - buttonDelay - 25) % 40 : 0;
  const beat1 = interpolate(glowCycle, [0, 4, 8], [0.4, 0.8, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const beat2 = interpolate(glowCycle, [12, 16, 20], [0.4, 0.6, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const glowPulse = glowActive ? (beat1 + beat2 - 0.4) * glowIntensity : 0.4 * glowIntensity;

  // Impact ring on landing
  const showImpactRing = buttonProgress > 0.6 && buttonProgress < 1;
  const impactRingProgress = interpolate(buttonProgress, [0.6, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "relative",
        opacity: buttonProgress,
        transform: makeTransform([translateX(landingShake), scale(buttonScale * overshoot)])
      }}
    >
      {/* Impact ring */}
      {showImpactRing && (
        <div
          style={{
            position: "absolute",
            inset: -10 - impactRingProgress * 30,
            borderRadius: 20 + impactRingProgress * 10,
            border: `2px solid ${accentColor}`,
            opacity: (1 - impactRingProgress) * 0.4,
            pointerEvents: "none"
          }}
        />
      )}

      {/* Button */}
      <div
        style={{
          position: "relative",
          background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}dd 100%)`,
          padding: `${padding}px ${padding * 2.5}px`,
          borderRadius: 10,
          boxShadow: `
            0 0 ${35 * glowPulse}px ${accentColor}70,
            0 4px 20px rgba(0,0,0,0.3),
            inset 0 1px 0 rgba(255,255,255,0.2)
          `,
          overflow: "hidden"
        }}
      >
        <ButtonShine color={colors.cream} />

        {/* Secondary shine layer */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 50%)`,
            pointerEvents: "none"
          }}
        />

        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 17,
            fontWeight: 500,
            color: colors.background,
            textTransform: "uppercase",
            letterSpacing: "0.25em",
            position: "relative",
            zIndex: 1,
            textShadow: "0 1px 2px rgba(0,0,0,0.2)"
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

/**
 * ReliefCTA - Dramatic CTA with calm energy
 *
 * ENHANCED Features:
 * - Blueprint card with paper-like unfolding animation
 * - Staggered corner accent appearances
 * - CTA button with dramatic pop and micro-shake landing
 * - Pulsing heartbeat glow on button
 * - Typewriter URL reveal effect
 * - Floating ambient particles for data visualization feel
 * - Breathing/glow effects on completed elements
 * - Multiple pulse rings
 * - Overall feeling: "Here's your escape from the pain"
 */
export const ReliefCTA: React.FC<ReliefCTAProps> = ({
  accentColor,
  headline,
  subheadline,
  ctaText,
  url,
  x = 0,
  y = 0,
  scale: layoutScale = 1,
  rotate: layoutRotate = 0,
  opacity: layoutOpacity = 1,
  cardWidth = 320,
  cardHeight = 180,
  buttonPadding = 18,
  glowIntensity = 1
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Container entrance with soft fade
  const containerProgress = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  // Pulse ring timings - multiple rings for dramatic effect
  const pulseStartFrames = [35, 50, 70];

  // Ambient particles
  const particleCount = 12;
  const particles = React.useMemo(() => {
    return Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      radius: 150 + random(`particle-radius-${i}`) * 100
    }));
  }, []);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        transform: makeTransform([
          translateX(x),
          translateY(y),
          scale(layoutScale),
          rotate(layoutRotate)
        ]),
        opacity: layoutOpacity * containerProgress
      }}
    >
      {/* Ambient floating particles */}
      {particles.map((particle) => (
        <AmbientParticle
          key={particle.id}
          id={particle.id}
          color={accentColor}
          centerX={width / 2}
          centerY={height / 2}
          radius={particle.radius}
        />
      ))}

      {/* Multiple pulse rings behind everything */}
      {pulseStartFrames.map((startFrame, i) =>
        frame >= startFrame ? (
          <PulseRing
            key={i}
            centerX={width / 2}
            centerY={height / 2 + 40}
            color={accentColor}
            maxRadius={180 + i * 50}
            startFrame={startFrame}
            duration={80 + i * 10}
          />
        ) : null
      )}

      {/* Background ambient glow */}
      <div
        style={{
          position: "absolute",
          left: width / 2 - 200,
          top: height / 2 - 150,
          width: 400,
          height: 300,
          background: `radial-gradient(ellipse, ${accentColor}15 0%, transparent 70%)`,
          pointerEvents: "none",
          opacity: interpolate(frame, [20, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      />

      {/* Blueprint card with unfolding effect */}
      <BlueprintCard
        accentColor={accentColor}
        headline={headline}
        subheadline={subheadline}
        width={cardWidth}
        height={cardHeight}
      />

      {/* CTA Button with dramatic entrance */}
      <div style={{ marginTop: 36 }}>
        <CTAButton
          text={ctaText}
          accentColor={accentColor}
          padding={buttonPadding}
          glowIntensity={glowIntensity}
        />
      </div>

      {/* URL with typewriter effect */}
      <div style={{ marginTop: 24 }}>
        <TypewriterURL url={url} startFrame={55} color={accentColor} />
      </div>

      {/* Decorative line elements */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "visible"
        }}
      >
        {/* Top left decorative lines */}
        <g
          style={{
            opacity: interpolate(frame, [60, 80], [0, 0.3], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            })
          }}
        >
          <line
            x1={width * 0.1}
            y1={height * 0.15}
            x2={width * 0.2}
            y2={height * 0.15}
            stroke={accentColor}
            strokeWidth={1}
            strokeDasharray="4 4"
          />
          <line
            x1={width * 0.1}
            y1={height * 0.15}
            x2={width * 0.1}
            y2={height * 0.25}
            stroke={accentColor}
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        </g>

        {/* Bottom right decorative lines */}
        <g
          style={{
            opacity: interpolate(frame, [70, 90], [0, 0.3], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            })
          }}
        >
          <line
            x1={width * 0.9}
            y1={height * 0.85}
            x2={width * 0.8}
            y2={height * 0.85}
            stroke={accentColor}
            strokeWidth={1}
            strokeDasharray="4 4"
          />
          <line
            x1={width * 0.9}
            y1={height * 0.85}
            x2={width * 0.9}
            y2={height * 0.75}
            stroke={accentColor}
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        </g>
      </svg>
    </div>
  );
};
