import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  random
} from "remotion";
import { noise2D, noise3D } from "@remotion/noise";
import { Trail } from "@remotion/motion-blur";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";

/**
 * DisconnectedDataCards - Floating chaotic data sources showing the MESS
 *
 * Features:
 * - Cards float in chaotically showing disconnected data sources
 * - SignalDot trails try to connect them but fail (connection lines break)
 * - Particles showing data chaos
 * - Smooth transition to order when pipeline appears
 */

type DataSource = {
  id: string;
  label: string;
  icon: string;
  description: string;
};

const DATA_SOURCES: DataSource[] = [
  { id: "product", label: "Product Usage", icon: "📊", description: "Logins, features, engagement" },
  { id: "billing", label: "Billing", icon: "💳", description: "Invoices, payments, plans" },
  { id: "support", label: "Support", icon: "🎧", description: "Tickets, NPS, satisfaction" },
  { id: "crm", label: "CRM", icon: "📇", description: "Contacts, deals, activity" },
];

// Custom icon components (no emoji for professional look)
const ProductIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);

const BillingIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="6" y1="14" x2="10" y2="14" />
  </svg>
);

const SupportIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <circle cx="12" cy="17" r="0.5" fill={color} />
  </svg>
);

const CRMIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5}>
    <circle cx="12" cy="7" r="4" />
    <path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
  </svg>
);

const ICONS: Record<string, React.FC<{ color: string }>> = {
  product: ProductIcon,
  billing: BillingIcon,
  support: SupportIcon,
  crm: CRMIcon,
};

// Card positions in chaotic state (normalized 0-1)
const CHAOTIC_POSITIONS = [
  { x: 0.1, y: 0.2 },
  { x: 0.75, y: 0.15 },
  { x: 0.2, y: 0.7 },
  { x: 0.8, y: 0.65 },
];

// Card positions in ordered state
const ORDERED_POSITIONS = [
  { x: 0.1, y: 0.5 },
  { x: 0.35, y: 0.5 },
  { x: 0.6, y: 0.5 },
  { x: 0.85, y: 0.5 },
];

type DataCardProps = {
  source: DataSource;
  index: number;
  localFrame: number;
  fps: number;
  chaosProgress: number;
  accentColor: string;
  containerWidth: number;
  containerHeight: number;
};

const DataCard: React.FC<DataCardProps> = ({
  source,
  index,
  localFrame,
  fps,
  chaosProgress,
  accentColor,
  containerWidth,
  containerHeight
}) => {
  const frame = useCurrentFrame();

  // Staggered entrance
  const entranceDelay = index * 8;
  const entranceProgress = spring({
    frame: localFrame - entranceDelay,
    fps,
    config: { damping: 12, stiffness: 100 }
  });

  // Position interpolation between chaos and order
  const chaoticPos = CHAOTIC_POSITIONS[index];
  const orderedPos = ORDERED_POSITIONS[index];

  const baseX = interpolate(chaosProgress, [0, 1], [chaoticPos.x, orderedPos.x]) * containerWidth;
  const baseY = interpolate(chaosProgress, [0, 1], [chaoticPos.y, orderedPos.y]) * containerHeight;

  // Noise-based floating movement (reduces with order)
  const noiseSeed = `card-${source.id}`;
  const noiseIntensity = interpolate(chaosProgress, [0, 1], [1, 0]);
  const driftX = noise2D(noiseSeed + "-x", frame * 0.015, index) * 25 * noiseIntensity;
  const driftY = noise2D(noiseSeed + "-y", frame * 0.012, index + 10) * 20 * noiseIntensity;
  const driftRotate = noise2D(noiseSeed + "-r", frame * 0.01, index + 20) * 8 * noiseIntensity;

  // Scale animation
  const cardScale = interpolate(entranceProgress, [0, 1], [0.6, 1]);

  // Glow effect on hover/focus (pulsing when chaotic)
  const glowPulse = chaosProgress < 0.8
    ? interpolate(Math.sin(frame * 0.08 + index * 1.5), [-1, 1], [0.2, 0.5])
    : 0.3;

  const IconComponent = ICONS[source.id];

  return (
    <div
      style={{
        position: "absolute",
        left: baseX + driftX - 65,
        top: baseY + driftY - 40,
        width: 130,
        opacity: interpolate(entranceProgress, [0, 1], [0, 1]),
        transform: makeTransform([
          scale(cardScale),
          rotate(driftRotate)
        ]),
        transformOrigin: "center"
      }}
    >
      {/* Card glow */}
      <div
        style={{
          position: "absolute",
          inset: -8,
          background: `radial-gradient(ellipse at center, ${accentColor}${Math.round(glowPulse * 60).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
          filter: "blur(12px)",
          pointerEvents: "none"
        }}
      />

      {/* Card body */}
      <div
        style={{
          position: "relative",
          padding: "16px 14px",
          backgroundColor: colors.surfaceElevated,
          border: `1px solid ${colors.border}`,
          borderRadius: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: `${accentColor}15`,
            borderRadius: 6
          }}
        >
          <IconComponent color={accentColor} />
        </div>

        {/* Label */}
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 10,
            color: colors.cream,
            textAlign: "center",
            letterSpacing: "0.02em",
            lineHeight: 1.2
          }}
        >
          {source.label}
        </div>
      </div>
    </div>
  );
};

type FailingConnectionProps = {
  from: { x: number; y: number };
  to: { x: number; y: number };
  localFrame: number;
  index: number;
  accentColor: string;
};

const FailingConnection: React.FC<FailingConnectionProps> = ({
  from,
  to,
  localFrame,
  index,
  accentColor
}) => {
  const frame = useCurrentFrame();

  // Connection attempts and fails
  const attemptCycle = 60; // frames per attempt
  const cycleProgress = ((localFrame + index * 20) % attemptCycle) / attemptCycle;

  // Line extends then breaks/fades
  const lineProgress = interpolate(
    cycleProgress,
    [0, 0.4, 0.6, 1],
    [0, 0.7, 0.5, 0],
    { extrapolateRight: "clamp" }
  );

  // Calculate midpoint and a perpendicular offset for "breaking" effect
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;

  // Break point moves with progress
  const breakX = interpolate(lineProgress, [0, 1], [from.x, midX]);
  const breakY = interpolate(lineProgress, [0, 1], [from.y, midY]);

  // Glitch offset
  const glitchX = noise2D(`conn-${index}`, frame * 0.1, 0) * 8 * (1 - lineProgress);
  const glitchY = noise2D(`conn-${index}-y`, frame * 0.1, 1) * 8 * (1 - lineProgress);

  if (lineProgress < 0.05) return null;

  return (
    <g opacity={interpolate(cycleProgress, [0, 0.1, 0.5, 0.7], [0, 0.8, 0.8, 0])}>
      {/* Dashed background line showing intended path */}
      <line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke={colors.border}
        strokeWidth={1}
        strokeDasharray="4 4"
        opacity={0.3}
      />

      {/* Active connection attempt */}
      <line
        x1={from.x}
        y1={from.y}
        x2={breakX + glitchX}
        y2={breakY + glitchY}
        stroke={accentColor}
        strokeWidth={2}
        strokeLinecap="round"
      />

      {/* Spark at break point */}
      {cycleProgress > 0.35 && cycleProgress < 0.7 && (
        <circle
          cx={breakX + glitchX}
          cy={breakY + glitchY}
          r={3 + Math.sin(frame * 0.5) * 2}
          fill={colors.errorRed}
          opacity={0.8}
        />
      )}
    </g>
  );
};

type ChaosParticleProps = {
  index: number;
  localFrame: number;
  containerWidth: number;
  containerHeight: number;
};

const ChaosParticle: React.FC<ChaosParticleProps> = ({
  index,
  localFrame,
  containerWidth,
  containerHeight
}) => {
  const frame = useCurrentFrame();

  // Random initial position
  const startX = random(`particle-x-${index}`) * containerWidth;
  const startY = random(`particle-y-${index}`) * containerHeight;
  const speed = 0.5 + random(`particle-speed-${index}`) * 1;
  const size = 2 + random(`particle-size-${index}`) * 3;

  // Drifting motion
  const drift = ((localFrame * speed + index * 50) % 200) / 200;
  const x = startX + noise2D(`p-${index}`, drift * 5, 0) * 100;
  const y = startY + noise2D(`p-${index}-y`, drift * 5, 1) * 80 - drift * 50;

  const opacity = interpolate(drift, [0, 0.2, 0.8, 1], [0, 0.6, 0.6, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: colors.mutedForeground,
        opacity: opacity * 0.5
      }}
    />
  );
};

type DisconnectedDataCardsProps = {
  accentColor: string;
  localFrame: number;
  transitionToOrder?: boolean;
};

export const DisconnectedDataCards: React.FC<DisconnectedDataCardsProps> = ({
  accentColor,
  localFrame,
  transitionToOrder = false
}) => {
  const { fps } = useVideoConfig();

  // Container dimensions
  const containerWidth = 520;
  const containerHeight = 280;

  // Chaos to order transition
  const chaosProgress = transitionToOrder
    ? interpolate(localFrame, [90, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;

  // Overall opacity (fade in at start, fade out if transitioning)
  const opacity = interpolate(
    localFrame,
    [0, 15, 100, 120],
    [0, 1, 1, transitionToOrder ? 0 : 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Connection line endpoints (between cards)
  const connections = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 0, to: 2 },
    { from: 1, to: 3 },
  ];

  const getCardCenter = (index: number) => {
    const pos = interpolate(chaosProgress, [0, 1], [
      CHAOTIC_POSITIONS[index].x,
      ORDERED_POSITIONS[index].x
    ]) * containerWidth;
    const posY = interpolate(chaosProgress, [0, 1], [
      CHAOTIC_POSITIONS[index].y,
      ORDERED_POSITIONS[index].y
    ]) * containerHeight;
    return { x: pos, y: posY };
  };

  return (
    <div
      style={{
        position: "relative",
        width: containerWidth,
        height: containerHeight,
        opacity
      }}
    >
      {/* Chaos particles */}
      {chaosProgress < 0.5 && Array.from({ length: 20 }).map((_, i) => (
        <ChaosParticle
          key={i}
          index={i}
          localFrame={localFrame}
          containerWidth={containerWidth}
          containerHeight={containerHeight}
        />
      ))}

      {/* Failing connection lines */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: interpolate(chaosProgress, [0, 0.8], [1, 0])
        }}
        width={containerWidth}
        height={containerHeight}
      >
        {connections.map((conn, i) => (
          <FailingConnection
            key={i}
            from={getCardCenter(conn.from)}
            to={getCardCenter(conn.to)}
            localFrame={localFrame}
            index={i}
            accentColor={accentColor}
          />
        ))}
      </svg>

      {/* Data cards */}
      {DATA_SOURCES.map((source, index) => (
        <DataCard
          key={source.id}
          source={source}
          index={index}
          localFrame={localFrame}
          fps={fps}
          chaosProgress={chaosProgress}
          accentColor={accentColor}
          containerWidth={containerWidth}
          containerHeight={containerHeight}
        />
      ))}
    </div>
  );
};
