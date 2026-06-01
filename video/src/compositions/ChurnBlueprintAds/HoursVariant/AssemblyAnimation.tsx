import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, random } from "remotion";
import { evolvePath } from "@remotion/paths";
import { Trail } from "@remotion/motion-blur";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { z } from "zod";
import { colors } from "../../../lib/colors";
import { fonts } from "../../../lib/fonts";
import { SceneCamera, SignalDot } from "../../../components/Motion";

// Schema for Remotion Studio controls
export const assemblyAnimationSchema = z.object({
  accentColor: z.string().default("#FFBF00").describe("Accent color"),
  x: z.number().default(0).describe("X offset in px"),
  y: z.number().default(0).describe("Y offset in px"),
  scale: z.number().default(1).describe("Scale multiplier"),
  rotate: z.number().default(0).describe("Rotation in degrees"),
  opacity: z.number().default(1).describe("Opacity (0-1)"),
  cardWidth: z.number().default(300).describe("System card width"),
  cardHeight: z.number().default(100).describe("System card height"),
  integrationGap: z.number().default(24).describe("Gap between integration logos")
});

export type AssemblyAnimationProps = {
  accentColor: string;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  cardWidth?: number;
  cardHeight?: number;
  integrationGap?: number;
};

/**
 * Data stream particle flowing into the system
 */
const DataStreamParticle: React.FC<{
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startFrame: number;
  duration: number;
  color: string;
  size?: number;
}> = ({ id, startX, startY, endX, endY, startFrame, duration, color, size = 6 }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > duration) return null;

  const progress = localFrame / duration;

  // Curved path using bezier-like interpolation
  const controlX = (startX + endX) / 2 + (random(`ctrl-x-${id}`) - 0.5) * 100;
  const controlY = (startY + endY) / 2 + (random(`ctrl-y-${id}`) - 0.5) * 80;

  // Quadratic bezier interpolation
  const t = progress;
  const x = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * controlX + t * t * endX;
  const y = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * controlY + t * t * endY;

  const opacity = interpolate(progress, [0, 0.1, 0.8, 1], [0, 1, 1, 0], {
    extrapolateRight: "clamp"
  });

  const particleScale = interpolate(progress, [0, 0.5, 1], [0.5, 1, 0.3], {
    extrapolateRight: "clamp"
  });

  return (
    <Trail layers={12} lagInFrames={0.25} trailOpacity={0.7}>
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
          transform: `scale(${particleScale})`,
          boxShadow: `0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color}60`
        }}
      />
    </Trail>
  );
};

/**
 * Pulsing connection line between components
 */
const ConnectionLine: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  startFrame: number;
  pulseSpeed?: number;
}> = ({ x1, y1, x2, y2, color, startFrame, pulseSpeed = 0.15 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  // Line draw-in animation
  const drawProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 200 }
  });

  // Pulsing glow
  const pulsePhase = localFrame * pulseSpeed;
  const pulseIntensity = 0.5 + Math.sin(pulsePhase) * 0.3;

  // Calculate intermediate point for animation
  const currentX2 = interpolate(drawProgress, [0, 1], [x1, x2]);
  const currentY2 = interpolate(drawProgress, [0, 1], [y1, y2]);

  // Data pulse traveling along the line
  const dataPulseProgress = (localFrame % 30) / 30;
  const dataPulseX = interpolate(dataPulseProgress, [0, 1], [x1, x2]);
  const dataPulseY = interpolate(dataPulseProgress, [0, 1], [y1, y2]);

  return (
    <svg
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "visible"
      }}
    >
      {/* Main line */}
      <line
        x1={x1}
        y1={y1}
        x2={currentX2}
        y2={currentY2}
        stroke={color}
        strokeWidth={2}
        strokeDasharray="6 4"
        opacity={0.6 * drawProgress}
        style={{
          filter: `drop-shadow(0 0 ${4 * pulseIntensity}px ${color})`
        }}
      />

      {/* Data pulse dot */}
      {drawProgress > 0.8 && (
        <circle
          cx={dataPulseX}
          cy={dataPulseY}
          r={4}
          fill={color}
          opacity={0.8}
          style={{
            filter: `drop-shadow(0 0 8px ${color})`
          }}
        />
      )}
    </svg>
  );
};

/**
 * Integration logo component with dramatic pop entrance and impact effect
 */
const IntegrationLogo: React.FC<{
  name: string;
  icon: string;
  delay: number;
  accentColor: string;
  index: number;
}> = ({ name, icon, delay, accentColor, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const popProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 8, stiffness: 180, mass: 0.8 }
  });

  const scaleValue = interpolate(popProgress, [0, 1], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const opacity = interpolate(popProgress, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Dramatic overshoot bounce
  const overshoot =
    popProgress > 0.5
      ? 1 + Math.sin((popProgress - 0.5) * Math.PI * 6) * 0.08 * (1 - popProgress)
      : 1;

  // Landing shake
  const isLanding = popProgress > 0.7 && popProgress < 0.95;
  const landingShake = isLanding
    ? noise2D(`landing-${index}`, (popProgress - 0.7) * 100, index) * 3 * (0.95 - popProgress) * 4
    : 0;

  // Rotation on entry
  const entryRotation = interpolate(popProgress, [0, 0.6, 1], [15, -3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Impact ring
  const showImpactRing = popProgress > 0.6 && popProgress < 1;
  const impactRingProgress = interpolate(popProgress, [0.6, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: `${accentColor}15`,
        border: `1px solid ${accentColor}50`,
        borderRadius: 8,
        padding: "10px 16px",
        opacity,
        transform: makeTransform([
          translateX(landingShake),
          scale(scaleValue * overshoot),
          rotate(entryRotation)
        ]),
        boxShadow: popProgress > 0.5 ? `0 0 20px ${accentColor}30` : "none"
      }}
    >
      {/* Impact ring */}
      {showImpactRing && (
        <div
          style={{
            position: "absolute",
            inset: -10 - impactRingProgress * 20,
            borderRadius: 20,
            border: `2px solid ${accentColor}`,
            opacity: (1 - impactRingProgress) * 0.5,
            pointerEvents: "none"
          }}
        />
      )}

      <span style={{ fontSize: 18 }}>{icon}</span>
      <span
        style={{
          fontFamily: fonts.mono,
          fontSize: 12,
          color: accentColor,
          textTransform: "uppercase",
          letterSpacing: "0.1em"
        }}
      >
        {name}
      </span>
    </div>
  );
};

/**
 * Animated system card that builds piece by piece with satisfying effects
 */
const SystemCard: React.FC<{
  accentColor: string;
  width: number;
  height: number;
}> = ({ accentColor, width, height }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Border draws in with dramatic timing
  const borderProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 }
  });

  // Border path (rectangle with rounded corners approximation)
  const borderPath = `M 8 0 L ${width - 8} 0 Q ${width} 0 ${width} 8 L ${width} ${height - 8} Q ${width} ${height} ${width - 8} ${height} L 8 ${height} Q 0 ${height} 0 ${height - 8} L 0 8 Q 0 0 8 0`;
  const borderEvolution = evolvePath(borderProgress, borderPath);

  // Fill fades in after border with glow
  const fillDelay = 15;
  const fillProgress = spring({
    frame: frame - fillDelay,
    fps,
    config: { damping: 200 }
  });

  // Icon appears with dramatic bounce
  const iconDelay = 25;
  const iconProgress = spring({
    frame: frame - iconDelay,
    fps,
    config: { damping: 10, stiffness: 180 }
  });

  const iconScale = interpolate(iconProgress, [0, 1], [0.3, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Icon overshoot
  const iconOvershoot =
    iconProgress > 0.5
      ? 1 + Math.sin((iconProgress - 0.5) * Math.PI * 4) * 0.1 * (1 - iconProgress)
      : 1;

  // Text reveals with stagger
  const textDelay = 35;
  const textProgress = spring({
    frame: frame - textDelay,
    fps,
    config: { damping: 200 }
  });

  const subtextDelay = 42;
  const subtextProgress = spring({
    frame: frame - subtextDelay,
    fps,
    config: { damping: 200 }
  });

  // Glow pulse after assembly complete
  const assemblyComplete = frame > 55;
  const glowPulse = assemblyComplete ? 0.4 + Math.sin((frame - 55) * 0.12) * 0.2 : 0;

  // Breathing scale effect when complete
  const breathingScale = assemblyComplete ? 1 + Math.sin((frame - 55) * 0.08) * 0.008 : 1;

  // Corner accent animations
  const cornerDelay = 45;
  const cornerProgress = spring({
    frame: frame - cornerDelay,
    fps,
    config: { damping: 15, stiffness: 150 }
  });

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        transform: `scale(${breathingScale})`
      }}
    >
      {/* Background fill with gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${accentColor}18 0%, ${accentColor}08 100%)`,
          borderRadius: 8,
          opacity: fillProgress,
          boxShadow:
            glowPulse > 0
              ? `0 0 ${40 * glowPulse}px ${accentColor}50, inset 0 0 ${20 * glowPulse}px ${accentColor}15`
              : "none"
        }}
      />

      {/* Animated border */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height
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
            filter: borderProgress > 0.5 ? `drop-shadow(0 0 6px ${accentColor}60)` : "none"
          }}
        />
      </svg>

      {/* Corner accents with pop animation */}
      {[
        [0, 0],
        [width - 4, 0],
        [0, height - 4],
        [width - 4, height - 4]
      ].map(([cx, cy], i) => {
        const cornerScale = interpolate(cornerProgress, [i * 0.1, i * 0.1 + 0.3], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx,
              top: cy,
              width: 4,
              height: 4,
              background: accentColor,
              opacity: cornerScale,
              transform: `scale(${cornerScale})`,
              boxShadow: `0 0 8px ${accentColor}`
            }}
          />
        );
      })}

      {/* Content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14
        }}
      >
        {/* Checkmark icon with satisfying animation */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: `${accentColor}25`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: iconProgress,
            transform: `scale(${iconScale * iconOvershoot})`,
            boxShadow: iconProgress > 0.8 ? `0 0 15px ${accentColor}40` : "none"
          }}
        >
          <svg width={22} height={22} viewBox="0 0 20 20" fill="none">
            <path
              d="M4 10.5L8 14.5L16 5.5"
              stroke={accentColor}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={22}
              strokeDashoffset={interpolate(iconProgress, [0, 1], [22, 0])}
              style={{
                filter: iconProgress > 0.7 ? `drop-shadow(0 0 4px ${accentColor})` : "none"
              }}
            />
          </svg>
        </div>

        {/* Text with staggered reveal */}
        <div>
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 18,
              fontWeight: 500,
              color: accentColor,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              opacity: textProgress,
              transform: `translateX(${interpolate(textProgress, [0, 1], [-15, 0])}px)`,
              textShadow: textProgress > 0.8 ? `0 0 10px ${accentColor}40` : "none"
            }}
          >
            Automated System
          </div>
          <div
            style={{
              fontFamily: fonts.sans,
              fontSize: 12,
              color: colors.mutedForeground,
              marginTop: 4,
              opacity: subtextProgress,
              transform: `translateX(${interpolate(subtextProgress, [0, 1], [-10, 0])}px)`
            }}
          >
            Real-time churn risk scoring
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Progress indicator dots
 */
const ProgressIndicator: React.FC<{
  steps: string[];
  activeIndex: number;
  accentColor: string;
  startFrame: number;
}> = ({ steps, activeIndex, accentColor, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  return (
    <div
      style={{
        display: "flex",
        gap: 24,
        alignItems: "center"
      }}
    >
      {steps.map((step, i) => {
        const stepDelay = i * 8;
        const stepProgress = spring({
          frame: localFrame - stepDelay,
          fps,
          config: { damping: 200 }
        });

        const isActive = i === activeIndex;
        const isPast = i < activeIndex;

        return (
          <div
            key={step}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              opacity: stepProgress
            }}
          >
            {/* Progress dot */}
            <div
              style={{
                width: isActive ? 10 : 6,
                height: isActive ? 10 : 6,
                borderRadius: "50%",
                background: isActive || isPast ? accentColor : colors.mutedForeground,
                boxShadow: isActive ? `0 0 12px ${accentColor}` : "none",
                transition: "none" // Avoid CSS transitions
              }}
            />

            {/* Step label */}
            <span
              style={{
                fontFamily: fonts.mono,
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: isActive ? accentColor : colors.mutedForeground
              }}
            >
              {step}
            </span>

            {/* Connector line */}
            {i < steps.length - 1 && (
              <div
                style={{
                  width: 30,
                  height: 1,
                  background: isPast ? accentColor : colors.border,
                  marginLeft: 8
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

/**
 * AssemblyAnimation - System card building piece by piece from chaos
 *
 * ENHANCED Features:
 * - Dramatic snap-together animations with bounce overshoots
 * - Particle streams flowing INTO the system card
 * - Micro-shake landing impacts on each piece
 * - Pulsing data flow connection lines
 * - Integration logos with spin/flip before landing
 * - Progress indicators with step highlighting
 * - Breathing/glow effects when assembly complete
 * - Corner accent pop animations
 */
export const AssemblyAnimation: React.FC<AssemblyAnimationProps> = ({
  accentColor,
  x = 0,
  y = 0,
  scale: layoutScale = 1,
  rotate: layoutRotate = 0,
  opacity: layoutOpacity = 1,
  cardWidth = 300,
  cardHeight = 100,
  integrationGap = 24
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Container entrance
  const containerProgress = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  // Integration logos stagger with longer delays for dramatic effect
  const integrations = [
    { name: "HubSpot", icon: "🟠", delay: 55 },
    { name: "Salesforce", icon: "☁️", delay: 65 },
    { name: "Slack", icon: "💬", delay: 75 },
    { name: "Email", icon: "📧", delay: 85 }
  ];

  // Pipeline arrow animation
  const arrowDelay = 90;
  const arrowProgress = spring({
    frame: frame - arrowDelay,
    fps,
    config: { damping: 200 }
  });

  // Center positions for data flow
  const systemCenterX = width / 2;
  const systemCenterY = height / 2 - 50;

  // Active step for progress indicator
  const activeStep = frame < 40 ? 0 : frame < 70 ? 1 : 2;

  // Data stream particles
  const dataStreams = [
    { id: 0, startX: width * 0.08, startY: systemCenterY - 80, startFrame: 8, duration: 35 },
    { id: 1, startX: width * 0.92, startY: systemCenterY - 60, startFrame: 15, duration: 35 },
    { id: 2, startX: width * 0.15, startY: systemCenterY + 100, startFrame: 22, duration: 35 },
    { id: 3, startX: width * 0.85, startY: systemCenterY + 80, startFrame: 28, duration: 35 },
    { id: 4, startX: width * 0.05, startY: systemCenterY, startFrame: 35, duration: 35 },
    { id: 5, startX: width * 0.95, startY: systemCenterY + 20, startFrame: 42, duration: 35 }
  ];

  return (
    <SceneCamera intensity={0.5}>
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
        {/* Data stream particles flowing into system */}
        {dataStreams.map((stream) => (
          <DataStreamParticle
            key={stream.id}
            id={stream.id}
            startX={stream.startX}
            startY={stream.startY}
            endX={systemCenterX}
            endY={systemCenterY}
            startFrame={stream.startFrame}
            duration={stream.duration}
            color={accentColor}
            size={8}
          />
        ))}

        {/* Connection lines to system */}
        {frame > 50 && (
          <>
            <ConnectionLine
              x1={width * 0.2}
              y1={systemCenterY + 140}
              x2={systemCenterX - cardWidth / 3}
              y2={systemCenterY + cardHeight / 2 + 10}
              color={accentColor}
              startFrame={50}
            />
            <ConnectionLine
              x1={width * 0.8}
              y1={systemCenterY + 140}
              x2={systemCenterX + cardWidth / 3}
              y2={systemCenterY + cardHeight / 2 + 10}
              color={accentColor}
              startFrame={55}
            />
          </>
        )}

        {/* Main system card */}
        <SystemCard accentColor={accentColor} width={cardWidth} height={cardHeight} />

        {/* Pipeline section */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            marginTop: 45
          }}
        >
          {/* Pipeline label with glow */}
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 11,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              opacity: interpolate(frame, [48, 58], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              }),
              textShadow: frame > 58 ? `0 0 10px ${colors.mutedForeground}40` : "none"
            }}
          >
            Data Pipeline
          </div>

          {/* Integration logos row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: integrationGap
            }}
          >
            {/* Input integrations */}
            <div style={{ display: "flex", gap: 14 }}>
              <IntegrationLogo
                name={integrations[0].name}
                icon={integrations[0].icon}
                delay={integrations[0].delay}
                accentColor={accentColor}
                index={0}
              />
              <IntegrationLogo
                name={integrations[1].name}
                icon={integrations[1].icon}
                delay={integrations[1].delay}
                accentColor={accentColor}
                index={1}
              />
            </div>

            {/* Animated arrow with pulse */}
            <svg
              width={70}
              height={28}
              style={{
                opacity: arrowProgress,
                transform: `translateX(${interpolate(arrowProgress, [0, 1], [-15, 0])}px)`
              }}
            >
              {/* Arrow line */}
              <path
                d="M 0 14 L 52 14"
                stroke={accentColor}
                strokeWidth={2}
                strokeDasharray="5 4"
                opacity={0.8}
              />
              {/* Arrow head */}
              <polygon points="52,14 44,8 44,20" fill={accentColor} />
              {/* Traveling pulse */}
              {arrowProgress > 0.5 && (
                <circle
                  cx={interpolate((frame % 25) / 25, [0, 1], [5, 48])}
                  cy={14}
                  r={3}
                  fill={accentColor}
                  style={{
                    filter: `drop-shadow(0 0 6px ${accentColor})`
                  }}
                />
              )}
            </svg>

            {/* Output integrations */}
            <div style={{ display: "flex", gap: 14 }}>
              <IntegrationLogo
                name={integrations[2].name}
                icon={integrations[2].icon}
                delay={integrations[2].delay}
                accentColor={accentColor}
                index={2}
              />
              <IntegrationLogo
                name={integrations[3].name}
                icon={integrations[3].icon}
                delay={integrations[3].delay}
                accentColor={accentColor}
                index={3}
              />
            </div>
          </div>

          {/* Progress indicator */}
          <ProgressIndicator
            steps={["Ingest", "Score", "Alert"]}
            activeIndex={activeStep}
            accentColor={accentColor}
            startFrame={95}
          />
        </div>
      </div>
    </SceneCamera>
  );
};
