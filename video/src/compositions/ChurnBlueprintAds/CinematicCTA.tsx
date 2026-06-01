import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { Trail } from "@remotion/motion-blur";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { ButtonShine, PulseRing } from "../../components/Motion";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

// Multi-layer particle system with depth
type DepthParticleProps = {
  index: number;
  accentColor: string;
  startFrame: number;
  layer: number; // 0 = background, 1 = mid, 2 = foreground
  width: number;
  height: number;
};

const DepthParticle: React.FC<DepthParticleProps> = ({
  index,
  accentColor,
  startFrame,
  layer,
  width,
  height
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  // Layer-based properties
  const speedMultiplier = 0.3 + layer * 0.3;
  const sizeMultiplier = 0.5 + layer * 0.5;
  const opacityBase = 0.05 + layer * 0.1;

  // Deterministic starting position
  const baseX = (index * 67 + layer * 200) % width;
  const baseY = (index * 43 + layer * 150) % height;

  // Organic floating movement
  const offsetX =
    noise2D(`depth-x-${index}-${layer}`, localFrame * 0.01 * speedMultiplier, index * 0.1) *
    (80 - layer * 20);
  const offsetY =
    noise2D(`depth-y-${index}-${layer}`, localFrame * 0.008 * speedMultiplier, index * 0.15 + 50) *
    (60 - layer * 15);

  // Twinkle opacity
  const opacityNoise = noise2D(
    `depth-o-${index}-${layer}`,
    localFrame * 0.025,
    index + layer * 100
  );
  const opacity = opacityBase + interpolate(opacityNoise, [-1, 1], [0, 0.2 + layer * 0.1]);

  // Size variation
  const size = (2 + (index % 3)) * sizeMultiplier;

  return (
    <circle
      cx={baseX + offsetX}
      cy={baseY + offsetY}
      r={size}
      fill={accentColor}
      opacity={opacity}
      style={{
        filter: layer < 1 ? `blur(${2 - layer}px)` : "none"
      }}
    />
  );
};

// Orbiting sparkle/glint around the CTA button
type OrbitingSparkleProps = {
  index: number;
  centerX: number;
  centerY: number;
  accentColor: string;
  startFrame: number;
  orbitRadius: number;
  speed: number;
};

const OrbitingSparkle: React.FC<OrbitingSparkleProps> = ({
  index,
  centerX,
  centerY,
  accentColor,
  startFrame,
  orbitRadius,
  speed
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  // Orbit calculation
  const angle = localFrame * speed * 0.02 + (index * Math.PI * 2) / 6;
  const x = centerX + Math.cos(angle) * orbitRadius;
  const y = centerY + Math.sin(angle) * (orbitRadius * 0.4); // Elliptical orbit

  // Twinkle effect
  const twinkle = 0.5 + Math.sin(localFrame * 0.3 + index * 2) * 0.5;

  // Size pulse
  const sizePulse = 3 + Math.sin(localFrame * 0.2 + index) * 1.5;

  return (
    <g>
      {/* Sparkle core */}
      <circle
        cx={x}
        cy={y}
        r={sizePulse}
        fill={accentColor}
        opacity={twinkle}
        style={{
          filter: `drop-shadow(0 0 ${sizePulse * 2}px ${accentColor})`
        }}
      />
      {/* Cross sparkle rays */}
      {[0, 45, 90, 135].map((rayAngle) => {
        const rayLength = sizePulse * 2.5 * twinkle;
        const rad = (rayAngle * Math.PI) / 180;
        return (
          <line
            key={rayAngle}
            x1={x - Math.cos(rad) * rayLength}
            y1={y - Math.sin(rad) * rayLength}
            x2={x + Math.cos(rad) * rayLength}
            y2={y + Math.sin(rad) * rayLength}
            stroke={accentColor}
            strokeWidth={1}
            opacity={twinkle * 0.6}
          />
        );
      })}
    </g>
  );
};

// Confetti particle for celebration
type ConfettiParticleProps = {
  index: number;
  centerX: number;
  centerY: number;
  accentColor: string;
  triggerFrame: number;
};

const ConfettiParticle: React.FC<ConfettiParticleProps> = ({
  index,
  centerX,
  centerY,
  accentColor,
  triggerFrame
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - triggerFrame;

  if (localFrame < 0 || localFrame > 80) return null;

  // Explosion direction
  const angle = (index / 20) * Math.PI * 2 + noise2D("conf-angle", index, 0) * 0.5;
  const speed = 100 + noise2D("conf-speed", index, 0) * 60;

  // Physics
  const progress = interpolate(localFrame, [0, 80], [0, 1], {
    extrapolateRight: "clamp"
  });

  const x = centerX + Math.cos(angle) * speed * progress;
  const y = centerY + Math.sin(angle) * speed * progress * 0.5 + progress * progress * 80; // Gravity

  // Rotation
  const rotation = localFrame * (5 + (index % 5));

  // Fade out
  const opacity = interpolate(progress, [0, 0.3, 1], [0.9, 0.8, 0]);

  // Random color variation (use accent color variations)
  const hueShift = (index % 3) * 15;

  // Shape variation
  const shapeType = index % 3;
  const size = 4 + (index % 4);

  return (
    <g
      style={{
        transform: makeTransform([translateX(x), translateY(y), rotate(rotation)]),
        opacity
      }}
    >
      {shapeType === 0 && (
        <rect x={-size / 2} y={-size / 2} width={size} height={size} fill={accentColor} rx={1} />
      )}
      {shapeType === 1 && <circle cx={0} cy={0} r={size / 2} fill={accentColor} />}
      {shapeType === 2 && (
        <polygon
          points={`0,${-size / 2} ${size / 2},${size / 2} ${-size / 2},${size / 2}`}
          fill={accentColor}
        />
      )}
    </g>
  );
};

// Word-by-word reveal with impact
type WordRevealProps = {
  text: string;
  highlightWord?: string;
  accentColor: string;
  startFrame: number;
  fontSize: number;
  fontFamily: string;
  color: string;
};

const WordReveal: React.FC<WordRevealProps> = ({
  text,
  highlightWord,
  accentColor,
  startFrame,
  fontSize,
  fontFamily,
  color
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.3em",
        fontFamily,
        fontSize,
        lineHeight: 1.2
      }}
    >
      {words.map((word, i) => {
        const wordDelay = i * 4;
        const wordSpring = spring({
          frame: localFrame,
          fps,
          delay: wordDelay,
          config: { damping: 12, stiffness: 100 }
        });

        const wordY = interpolate(wordSpring, [0, 1], [25, 0]);
        const wordOpacity = interpolate(wordSpring, [0, 1], [0, 1]);
        const wordScale = interpolate(wordSpring, [0, 0.5, 1], [0.8, 1.08, 1]);

        const isHighlight =
          highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());

        // Impact glow on highlight word
        const highlightGlow =
          isHighlight && wordSpring > 0.9 ? 0.5 + Math.sin(frame * 0.1) * 0.25 : 0;

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: wordOpacity,
              transform: makeTransform([translateY(wordY), scale(wordScale)]),
              color: isHighlight ? accentColor : color,
              textShadow:
                highlightGlow > 0
                  ? `0 0 ${25 * highlightGlow}px ${accentColor}, 0 0 ${50 * highlightGlow}px ${accentColor}50`
                  : "none"
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// Typewriter URL effect
type TypewriterURLProps = {
  url: string;
  accentColor: string;
  startFrame: number;
};

const TypewriterURL: React.FC<TypewriterURLProps> = ({ url, accentColor, startFrame }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  // Characters to show
  const charsPerFrame = 0.8;
  const visibleChars = Math.min(Math.floor(localFrame * charsPerFrame), url.length);

  // Cursor blink
  const cursorVisible = visibleChars < url.length || Math.floor(frame * 0.1) % 2 === 0;

  return (
    <div
      style={{
        fontFamily: fonts.mono,
        fontSize: 13,
        color: colors.mutedForeground,
        letterSpacing: "0.15em"
      }}
    >
      <span>{url.substring(0, visibleChars)}</span>
      {cursorVisible && (
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: 14,
            backgroundColor: accentColor,
            marginLeft: 2,
            opacity: 0.8
          }}
        />
      )}
    </div>
  );
};

// Success checkmark with animation
type SuccessCheckProps = {
  centerX: number;
  centerY: number;
  accentColor: string;
  triggerFrame: number;
};

const SuccessCheck: React.FC<SuccessCheckProps> = ({
  centerX,
  centerY,
  accentColor,
  triggerFrame
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - triggerFrame;

  if (localFrame < 0) return null;

  const checkSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 10, stiffness: 100 }
  });

  const checkScale = interpolate(checkSpring, [0, 0.5, 1], [0, 1.2, 1]);
  const checkOpacity = interpolate(checkSpring, [0, 1], [0, 1]);

  // Checkmark path draw
  const checkDraw = interpolate(checkSpring, [0.3, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Glow pulse
  const glowPulse = checkSpring > 0.9 ? 0.5 + Math.sin(frame * 0.12) * 0.3 : 0;

  return (
    <g
      style={{
        opacity: checkOpacity,
        transform: makeTransform([translateX(centerX), translateY(centerY), scale(checkScale)]),
        transformOrigin: `${centerX}px ${centerY}px`
      }}
    >
      {/* Circle background */}
      <circle
        cx={0}
        cy={0}
        r={16}
        fill={`${colors.successGreen}20`}
        stroke={colors.successGreen}
        strokeWidth={2}
        style={{
          filter:
            glowPulse > 0 ? `drop-shadow(0 0 ${10 * glowPulse}px ${colors.successGreen})` : "none"
        }}
      />
      {/* Checkmark */}
      <path
        d="M-6 0L-2 4L7 -5"
        fill="none"
        stroke={colors.successGreen}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={20}
        strokeDashoffset={interpolate(checkDraw, [0, 1], [20, 0])}
      />
    </g>
  );
};

// Dramatic CTA button with massive presence
type CTAButtonProps = {
  text: string;
  accentColor: string;
  delay: number;
  layout: LayoutTransform;
};

const CTAButton: React.FC<CTAButtonProps> = ({ text, accentColor, delay, layout }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const buttonSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 10, stiffness: 80 }
  });

  // Dramatic entrance with overshoot
  const buttonScale = interpolate(buttonSpring, [0, 0.5, 1], [0.5, 1.15, 1]);
  const opacity = interpolate(buttonSpring, [0, 1], [0, 1]);
  const buttonY = interpolate(buttonSpring, [0, 1], [30, 0]);

  // Massive glow that intensifies
  const glowProgress = interpolate(frame - delay, [30, 80], [0.4, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Breathing glow effect
  const breathingGlow =
    buttonSpring > 0.9 ? glowProgress + Math.sin(frame * 0.08) * 0.15 : glowProgress;

  // Button position for effects
  const buttonX = width / 2;
  const buttonY_center = height / 2 + 65;

  return (
    <>
      {/* Multiple layered pulse rings */}
      <PulseRing
        centerX={buttonX}
        centerY={buttonY_center}
        color={accentColor}
        maxRadius={150}
        startFrame={delay + 15}
        duration={80}
      />
      <PulseRing
        centerX={buttonX}
        centerY={buttonY_center}
        color={accentColor}
        maxRadius={100}
        startFrame={delay + 30}
        duration={70}
      />
      <PulseRing
        centerX={buttonX}
        centerY={buttonY_center}
        color={accentColor}
        maxRadius={60}
        startFrame={delay + 45}
        duration={60}
      />

      {/* Orbiting sparkles around button */}
      <svg style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <OrbitingSparkle
            key={i}
            index={i}
            centerX={buttonX}
            centerY={buttonY_center}
            accentColor={accentColor}
            startFrame={delay + 40}
            orbitRadius={100 + (i % 2) * 30}
            speed={1 + (i % 3) * 0.5}
          />
        ))}
      </svg>

      <div
        style={{
          opacity: opacity * layout.opacity,
          transform: buildLayoutTransform(
            { x: 0, y: buttonY, scale: buttonScale, rotate: 0 },
            layout
          ),
          position: "relative"
        }}
      >
        {/* Outer glow layer */}
        <div
          style={{
            position: "absolute",
            inset: -15,
            background: accentColor,
            borderRadius: 12,
            opacity: breathingGlow * 0.3,
            filter: "blur(15px)"
          }}
        />

        {/* Button body */}
        <div
          style={{
            background: accentColor,
            color: colors.background,
            padding: "18px 44px",
            fontFamily: fonts.mono,
            fontSize: 15,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            position: "relative",
            overflow: "hidden",
            boxShadow: `
              0 0 ${40 * breathingGlow}px ${accentColor}80,
              0 0 ${80 * breathingGlow}px ${accentColor}40,
              0 6px 25px rgba(0,0,0,0.4)
            `
          }}
        >
          <ButtonShine color="#ffffff" />
          {text}
        </div>
      </div>
    </>
  );
};

export type CinematicCTAProps = {
  headline: string;
  subheadline?: string;
  ctaText: string;
  url: string;
  accentColor: string;
  textColor: string;
  layout: {
    endCard: LayoutTransform;
    ctaButton: LayoutTransform;
    url: LayoutTransform;
  };
};

export const CinematicCTA: React.FC<CinematicCTAProps> = ({
  headline,
  subheadline,
  ctaText,
  url,
  accentColor,
  textColor,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  // Confetti trigger
  const confettiTrigger = 50;

  // Particle layers
  const backgroundParticles = Array.from({ length: 20 }, (_, i) => i);
  const midParticles = Array.from({ length: 15 }, (_, i) => i);
  const foregroundParticles = Array.from({ length: 10 }, (_, i) => i);

  // Confetti particles
  const confettiParticles = Array.from({ length: 30 }, (_, i) => i);

  // Success check position
  const successCheckX = width / 2 + 100;
  const successCheckY = height / 2 + 65;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: containerSpring * layout.endCard.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerSpring, [0, 1], [20, 0]), scale: 1, rotate: 0 },
          layout.endCard
        )
      }}
    >
      {/* Multi-layer particle background */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none"
        }}
      >
        {/* Background layer (blurred, slow) */}
        {backgroundParticles.map((i) => (
          <DepthParticle
            key={`bg-${i}`}
            index={i}
            accentColor={accentColor}
            startFrame={0}
            layer={0}
            width={width}
            height={height}
          />
        ))}

        {/* Mid layer */}
        {midParticles.map((i) => (
          <DepthParticle
            key={`mid-${i}`}
            index={i}
            accentColor={accentColor}
            startFrame={0}
            layer={1}
            width={width}
            height={height}
          />
        ))}

        {/* Foreground layer (sharp, fast) */}
        {foregroundParticles.map((i) => (
          <DepthParticle
            key={`fg-${i}`}
            index={i}
            accentColor={accentColor}
            startFrame={0}
            layer={2}
            width={width}
            height={height}
          />
        ))}

        {/* Subtle connecting lines between particles */}
        {backgroundParticles.slice(0, 8).map((i) => {
          const x1 = 100 + (i % 8) * 90;
          const y1 = 60 + Math.floor(i / 8) * 100;
          const x2 = 100 + ((i + 1) % 8) * 90;
          const y2 = 120 + Math.floor((i + 1) / 8) * 100;

          const lineOpacity = interpolate(frame, [8 + i * 2, 20 + i * 2], [0, 0.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });

          return (
            <line
              key={`line-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={accentColor}
              strokeWidth={1}
              opacity={lineOpacity}
            />
          );
        })}

        {/* Confetti celebration */}
        {confettiParticles.map((i) => (
          <ConfettiParticle
            key={`confetti-${i}`}
            index={i}
            centerX={width / 2}
            centerY={height / 2}
            accentColor={accentColor}
            triggerFrame={confettiTrigger}
          />
        ))}

        {/* Success checkmark */}
        <SuccessCheck
          centerX={successCheckX}
          centerY={successCheckY}
          accentColor={accentColor}
          triggerFrame={70}
        />
      </svg>

      {/* Content stack */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 1
        }}
      >
        {/* Word-by-word headline reveal */}
        <WordReveal
          text={headline}
          highlightWord="Blueprint"
          accentColor={accentColor}
          startFrame={0}
          fontSize={40}
          fontFamily={fonts.serif}
          color={textColor}
        />

        {/* Subheadline with fade-in */}
        {subheadline && subheadline.trim().length > 0 && (
          <div
            style={{
              opacity: interpolate(frame, [20, 35], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              }),
              transform: makeTransform([
                translateY(
                  interpolate(frame, [20, 35], [15, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp"
                  })
                )
              ]),
              fontFamily: fonts.sans,
              fontSize: 19,
              color: colors.mutedForeground,
              textAlign: "center"
            }}
          >
            {subheadline}
          </div>
        )}

        {/* Dramatic CTA Button */}
        <div style={{ marginTop: 12 }}>
          <CTAButton
            text={ctaText}
            accentColor={accentColor}
            delay={25}
            layout={layout.ctaButton}
          />
        </div>

        {/* Typewriter URL */}
        <div
          style={{
            opacity: layout.url.opacity,
            transform: buildLayoutTransform({ x: 0, y: 0, scale: 1, rotate: 0 }, layout.url),
            marginTop: 12
          }}
        >
          <TypewriterURL url={url} accentColor={accentColor} startFrame={45} />
        </div>
      </div>
    </div>
  );
};
