import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import { evolvePath } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { Trail } from "@remotion/motion-blur";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";

/**
 * ChaosToOrder - Scattered data particles coalesce into an organized system
 *
 * Visual concept: Chaotic floating data points (representing spreadsheet chaos)
 * transform and flow into an organized pipeline. The key insight is showing
 * MOTION with PURPOSE - chaos becoming structured.
 */

type DataParticle = {
  id: number;
  label: string;
  chaosX: number;
  chaosY: number;
  chaosRotation: number;
  orderX: number;
  orderY: number;
  color: string;
  delay: number;
};

// Generate particles representing scattered data
const generateParticles = (): DataParticle[] => {
  const labels = [
    "MRR",
    "Seats",
    "NPS",
    "Tickets",
    "Logins",
    "Usage",
    "Renewal",
    "ARR",
    "DAU",
    "MAU",
    "Support",
    "Billing",
    "Churn",
    "Health"
  ];

  return labels.map((label, i) => ({
    id: i,
    label,
    // Chaotic positions - scattered around the area
    chaosX: (random(`chaos-x-${i}`) - 0.5) * 400,
    chaosY: (random(`chaos-y-${i}`) - 0.5) * 280,
    chaosRotation: (random(`chaos-rot-${i}`) - 0.5) * 60,
    // Ordered positions - converging to center pipeline
    orderX: interpolate(i, [0, labels.length - 1], [-150, 150]),
    orderY: 0,
    color: i < 5 ? colors.errorRed : i < 10 ? colors.amber : colors.cream,
    delay: random(`delay-${i}`) * 15
  }));
};

const PARTICLES = generateParticles();

type FloatingDataProps = {
  particle: DataParticle;
  transitionProgress: number;
  localFrame: number;
};

const FloatingData: React.FC<FloatingDataProps> = ({
  particle,
  transitionProgress,
  localFrame
}) => {
  const frame = useCurrentFrame();

  // Particle starts chaotic, ends ordered
  const x = interpolate(transitionProgress, [0, 1], [particle.chaosX, particle.orderX]);
  const y = interpolate(transitionProgress, [0, 1], [particle.chaosY, particle.orderY]);
  const rotation = interpolate(transitionProgress, [0, 1], [particle.chaosRotation, 0]);
  const scaleVal = interpolate(transitionProgress, [0, 0.5, 1], [0.8, 1.1, 1]);

  // Chaotic drift during chaos phase
  const chaosDrift = 1 - transitionProgress;
  const driftX = noise2D(`drift-x-${particle.id}`, frame * 0.03, 0) * 15 * chaosDrift;
  const driftY = noise2D(`drift-y-${particle.id}`, frame * 0.025, 1) * 12 * chaosDrift;
  const driftRot = noise2D(`drift-rot-${particle.id}`, frame * 0.02, 2) * 10 * chaosDrift;

  // Opacity and visibility
  const entranceProgress = interpolate(localFrame - particle.delay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Color transitions from chaos (muted/red) to order (amber/green)
  const orderedColor = transitionProgress > 0.8 ? colors.amber : particle.color;

  // Glow when transitioning
  const transitionGlow =
    interpolate(transitionProgress, [0.3, 0.7], [0, 0.6], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    }) *
    (1 -
      interpolate(transitionProgress, [0.8, 1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      }));

  return (
    <Trail
      layers={transitionProgress > 0.2 && transitionProgress < 0.9 ? 5 : 0}
      lagInFrames={0.12}
      trailOpacity={0.4}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: makeTransform([
            translateX(x + driftX - 40),
            translateY(y + driftY - 14),
            scale(scaleVal),
            rotate(rotation + driftRot)
          ]),
          opacity: entranceProgress,
          transformOrigin: "center"
        }}
      >
        {/* Data chip */}
        <div
          style={{
            padding: "6px 12px",
            background: `${orderedColor}15`,
            border: `1px solid ${orderedColor}60`,
            borderRadius: 6,
            fontFamily: fonts.mono,
            fontSize: 10,
            color: orderedColor,
            whiteSpace: "nowrap",
            boxShadow:
              transitionGlow > 0 ? `0 0 ${20 * transitionGlow}px ${orderedColor}80` : undefined
          }}
        >
          {particle.label}
        </div>
      </div>
    </Trail>
  );
};

type ChaosToOrderProps = {
  accentColor: string;
  localFrame: number;
  width?: number;
  height?: number;
};

export const ChaosToOrder: React.FC<ChaosToOrderProps> = ({
  accentColor,
  localFrame,
  width = 560,
  height = 320
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Container entrance
  const containerProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 200 }
  });

  // Main transition from chaos to order
  // Starts at frame 30, completes at frame 100
  const transitionProgress = interpolate(localFrame, [30, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic)
  });

  // Funnel/pipeline that appears as data converges
  const pipelineOpacity = interpolate(transitionProgress, [0.5, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // SVG path for the funnel shape
  const funnelPath = `M -180 -60 Q -80 -60 -40 0 L 40 0 Q 80 -60 180 -60 L 180 -40 Q 80 -40 50 10 L 50 40 L -50 40 L -50 10 Q -80 -40 -180 -40 Z`;

  // Draw progress for funnel
  const funnelDrawProgress = interpolate(transitionProgress, [0.4, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const funnelEvolution = evolvePath(funnelDrawProgress, funnelPath);

  // Output indicator appearing
  const outputProgress = interpolate(transitionProgress, [0.85, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        opacity: containerProgress,
        transform: `translateY(${interpolate(containerProgress, [0, 1], [20, 0])}px)`
      }}
    >
      {/* Chaos label - fades out */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 20,
          fontFamily: fonts.mono,
          fontSize: 10,
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          color: colors.errorRed,
          opacity: interpolate(transitionProgress, [0, 0.3], [0.8, 0], {
            extrapolateRight: "clamp"
          })
        }}
      >
        Scattered Data
      </div>

      {/* Order label - fades in */}
      <div
        style={{
          position: "absolute",
          top: 10,
          right: 20,
          fontFamily: fonts.mono,
          fontSize: 10,
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          color: accentColor,
          opacity: interpolate(transitionProgress, [0.7, 1], [0, 0.8], {
            extrapolateLeft: "clamp"
          })
        }}
      >
        Unified System
      </div>

      {/* Data particles */}
      {PARTICLES.map((particle) => (
        <FloatingData
          key={particle.id}
          particle={particle}
          transitionProgress={transitionProgress}
          localFrame={localFrame}
        />
      ))}

      {/* Central funnel/pipeline visualization */}
      <svg
        width={width}
        height={height}
        viewBox={`${-width / 2} ${-height / 2} ${width} ${height}`}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          pointerEvents: "none"
        }}
      >
        <defs>
          <linearGradient id="funnelGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors.mutedForeground} stopOpacity={0.2} />
            <stop offset="100%" stopColor={accentColor} stopOpacity={0.4} />
          </linearGradient>
          <filter id="funnelGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Funnel outline */}
        <path
          d={funnelPath}
          fill="none"
          stroke={accentColor}
          strokeWidth={2}
          strokeDasharray={funnelEvolution.strokeDasharray}
          strokeDashoffset={funnelEvolution.strokeDashoffset}
          opacity={pipelineOpacity}
          filter="url(#funnelGlow)"
        />

        {/* Funnel fill */}
        <path d={funnelPath} fill="url(#funnelGradient)" opacity={pipelineOpacity * 0.3} />

        {/* Output indicator - risk score box */}
        <g
          style={{
            opacity: outputProgress,
            transform: `translateY(${interpolate(outputProgress, [0, 1], [10, 0])}px)`
          }}
        >
          <rect
            x={-60}
            y={55}
            width={120}
            height={50}
            rx={8}
            fill={colors.surfaceElevated}
            stroke={accentColor}
            strokeWidth={2}
          />
          <text
            x={0}
            y={75}
            textAnchor="middle"
            fill={accentColor}
            fontFamily={fonts.mono}
            fontSize={11}
            fontWeight={600}
          >
            RISK SCORE
          </text>
          <text
            x={0}
            y={92}
            textAnchor="middle"
            fill={colors.cream}
            fontFamily={fonts.mono}
            fontSize={16}
            fontWeight={500}
          >
            87.4
          </text>
        </g>

        {/* Flow lines from funnel to output */}
        {outputProgress > 0.3 && (
          <>
            <line
              x1={0}
              y1={40}
              x2={0}
              y2={55}
              stroke={accentColor}
              strokeWidth={2}
              strokeDasharray="4 4"
              opacity={outputProgress}
            />
            {/* Energy dot flowing down */}
            <circle
              cx={0}
              cy={interpolate((frame % 30) / 30, [0, 1], [42, 53])}
              r={3}
              fill={accentColor}
              opacity={outputProgress * 0.8}
            />
          </>
        )}
      </svg>

      {/* Checkmark appears at the end */}
      {outputProgress > 0.5 && (
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            opacity: interpolate(outputProgress, [0.5, 1], [0, 1])
          }}
        >
          <svg width={20} height={20} viewBox="0 0 20 20">
            <circle
              cx={10}
              cy={10}
              r={8}
              fill={`${colors.successGreen}20`}
              stroke={colors.successGreen}
              strokeWidth={1.5}
            />
            <path
              d="M6 10 L9 13 L14 7"
              fill="none"
              stroke={colors.successGreen}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={14}
              strokeDashoffset={interpolate(outputProgress, [0.5, 1], [14, 0])}
            />
          </svg>
          <span
            style={{
              fontFamily: fonts.mono,
              fontSize: 11,
              color: colors.successGreen,
              textTransform: "uppercase",
              letterSpacing: "0.15em"
            }}
          >
            Automated
          </span>
        </div>
      )}
    </div>
  );
};
