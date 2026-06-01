import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { makeTransform, translateX, translateY, scale } from "@remotion/animation-utils";
import { Trail } from "@remotion/motion-blur";
import { fitText } from "@remotion/layout-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";
import { PulseRing } from "../../components/Motion";

// Safe padding to prevent content from touching edges
const SAFE_MARGIN = 40;

// Data source icons as simple SVG paths
const ICONS = {
  usage: "M3 3h18v18H3V3zm2 2v14h14V5H5zm2 10h2v4H7v-4zm4-6h2v10h-2V9zm4 3h2v7h-2v-7z",
  billing:
    "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z",
  support:
    "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z",
  crm: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
};

type DataSourceBoxProps = {
  label: string;
  icon: keyof typeof ICONS;
  accentColor: string;
  delay: number;
  x: number;
  y: number;
  index: number;
  boxWidth?: number;
};

const DataSourceBox: React.FC<DataSourceBoxProps> = ({
  label,
  icon,
  accentColor,
  delay,
  x,
  y,
  index,
  boxWidth = 100
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const boxSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 12, stiffness: 100 }
  });

  // Fly in from off-screen left with momentum
  const flyX = interpolate(boxSpring, [0, 1], [-width * 0.3, 0], {
    easing: Easing.out(Easing.back(1.2))
  });
  const opacity = interpolate(boxSpring, [0, 1], [0, 1]);
  const boxScale = interpolate(boxSpring, [0, 0.5, 1], [0.6, 1.08, 1]); // Overshoot

  // Subtle idle animation
  const idleY = boxSpring > 0.9 ? Math.sin(frame * 0.08 + index * 0.5) * 2 : 0;

  // Status indicator blink
  const statusBlink = boxSpring > 0.9 ? 0.5 + Math.sin(frame * 0.2 + index * 1.2) * 0.5 : 0;

  // Fit label text to available space (accounting for icon and padding)
  const labelMaxWidth = boxWidth - 50; // Space for icon and padding
  const { fontSize: fittedFontSize } = fitText({
    text: label,
    withinWidth: labelMaxWidth,
    fontFamily: "JetBrains Mono",
    fontWeight: "500"
  });
  const finalFontSize = Math.min(fittedFontSize, 11);

  const halfWidth = boxWidth / 2;

  return (
    <g
      style={{
        opacity,
        transform: makeTransform([translateX(x + flyX), translateY(y + idleY), scale(boxScale)]),
        transformOrigin: `${x}px ${y}px`
      }}
    >
      {/* Box background with glow */}
      <rect
        x={-halfWidth}
        y={-24}
        width={boxWidth}
        height={48}
        rx={8}
        fill={colors.surfaceElevated}
        stroke={colors.border}
        strokeWidth={1.5}
        style={{
          filter: boxSpring > 0.8 ? `drop-shadow(0 2px 8px rgba(0,0,0,0.3))` : "none"
        }}
      />

      {/* Status indicator dot */}
      <circle
        cx={-halfWidth + 15}
        cy={-14}
        r={3}
        fill={colors.successGreen}
        opacity={statusBlink}
        style={{
          filter: `drop-shadow(0 0 4px ${colors.successGreen})`
        }}
      />

      {/* Icon */}
      <g transform={`translate(${-halfWidth + 8}, -10) scale(0.65)`}>
        <path d={ICONS[icon]} fill={colors.mutedForeground} />
      </g>

      {/* Label */}
      <text
        x={4}
        y={5}
        fill={colors.mutedForeground}
        fontFamily={fonts.mono}
        fontSize={finalFontSize}
        style={{ textTransform: "uppercase", letterSpacing: "0.06em" }}
      >
        {label}
      </text>

      {/* Data output indicator */}
      <circle
        cx={halfWidth - 5}
        cy={0}
        r={4}
        fill="none"
        stroke={accentColor}
        strokeWidth={1.5}
        opacity={boxSpring > 0.9 ? 0.6 : 0}
      />
    </g>
  );
};

// Neural network visualization inside ML Model box
type NeuralNetworkVizProps = {
  width: number;
  height: number;
  accentColor: string;
  active: boolean;
};

const NeuralNetworkViz: React.FC<NeuralNetworkVizProps> = ({
  width,
  height,
  accentColor,
  active
}) => {
  const frame = useCurrentFrame();

  if (!active) return null;

  // 3 layers of nodes
  const layers = [3, 4, 2];
  const nodes: { x: number; y: number; layer: number; index: number }[] = [];

  layers.forEach((count, layerIndex) => {
    const layerX = -width / 2 + 15 + (layerIndex / (layers.length - 1)) * (width - 30);
    for (let i = 0; i < count; i++) {
      const nodeY = -height / 2 + 12 + ((i + 0.5) / count) * (height - 24);
      nodes.push({ x: layerX, y: nodeY, layer: layerIndex, index: i });
    }
  });

  // Connections between layers
  const connections: { from: number; to: number }[] = [];
  let nodeIndex = 0;
  for (let l = 0; l < layers.length - 1; l++) {
    const layerStart = nodeIndex;
    const layerEnd = nodeIndex + layers[l];
    const nextLayerStart = layerEnd;
    const nextLayerEnd = nextLayerStart + layers[l + 1];

    for (let i = layerStart; i < layerEnd; i++) {
      for (let j = nextLayerStart; j < nextLayerEnd; j++) {
        connections.push({ from: i, to: j });
      }
    }
    nodeIndex = layerEnd;
  }

  return (
    <g>
      {/* Connections with animated pulse */}
      {connections.map((conn, i) => {
        const from = nodes[conn.from];
        const to = nodes[conn.to];
        const pulsePhase = (frame * 0.15 + i * 0.2) % (Math.PI * 2);
        const pulseOpacity = 0.15 + Math.sin(pulsePhase) * 0.15;

        return (
          <line
            key={`conn-${i}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={accentColor}
            strokeWidth={1}
            opacity={pulseOpacity}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node, i) => {
        const pulsePhase = (frame * 0.12 + i * 0.3) % (Math.PI * 2);
        const nodeOpacity = 0.4 + Math.sin(pulsePhase) * 0.3;
        const nodeScale = 1 + Math.sin(pulsePhase) * 0.15;

        return (
          <circle
            key={`node-${i}`}
            cx={node.x}
            cy={node.y}
            r={3 * nodeScale}
            fill={accentColor}
            opacity={nodeOpacity}
          />
        );
      })}
    </g>
  );
};

type ProcessBoxProps = {
  label: string;
  sublabel?: string;
  isHero?: boolean;
  accentColor: string;
  delay: number;
  x: number;
  y: number;
  width?: number;
  height?: number;
};

const ProcessBox: React.FC<ProcessBoxProps> = ({
  label,
  sublabel,
  isHero = false,
  accentColor,
  delay,
  x,
  y,
  width = 90,
  height = 55
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hero box has bouncy entrance
  const boxSpring = spring({
    frame,
    fps,
    delay,
    config: isHero ? { damping: 8, stiffness: 60 } : { damping: 200 }
  });

  const boxScale = interpolate(boxSpring, [0, 0.6, 1], [0.4, 1.15, 1]); // Big overshoot for hero
  const opacity = interpolate(boxSpring, [0, 1], [0, 1]);

  // Hero dramatic pulsing with multiple frequencies
  const heroGlow =
    isHero && boxSpring > 0.9
      ? 0.7 + Math.sin(frame * 0.1) * 0.2 + Math.sin(frame * 0.06) * 0.1
      : 0;

  const heroBorderPulse = isHero && boxSpring > 0.9 ? 2.5 + Math.sin(frame * 0.12) * 0.8 : 2;

  const heroScale = isHero && boxSpring > 0.9 ? 1 + Math.sin(frame * 0.08) * 0.02 : 1;

  const bgColor = isHero ? `${accentColor}20` : colors.surfaceElevated;
  const borderColor = isHero ? accentColor : colors.border;

  // Fit label text to box width
  const labelMaxWidth = width - 16;
  const { fontSize: labelFittedSize } = fitText({
    text: label,
    withinWidth: labelMaxWidth,
    fontFamily: "JetBrains Mono",
    fontWeight: isHero ? "600" : "500"
  });
  const labelFontSize = Math.min(labelFittedSize, isHero ? 14 : 11);

  // Fit sublabel if present
  let sublabelFontSize = 10;
  if (sublabel) {
    const { fontSize: sublabelFittedSize } = fitText({
      text: sublabel,
      withinWidth: labelMaxWidth,
      fontFamily: "DM Sans",
      fontWeight: "400"
    });
    sublabelFontSize = Math.min(sublabelFittedSize, 10);
  }

  return (
    <g
      style={{
        opacity,
        transform: makeTransform([translateX(x), translateY(y), scale(boxScale * heroScale)]),
        transformOrigin: `${x}px ${y}px`
      }}
    >
      {/* Outer glow for hero */}
      {isHero && heroGlow > 0 && (
        <rect
          x={-width / 2 - 8}
          y={-height / 2 - 8}
          width={width + 16}
          height={height + 16}
          rx={12}
          fill="none"
          stroke={accentColor}
          strokeWidth={1}
          opacity={heroGlow * 0.4}
          style={{
            filter: `blur(4px)`
          }}
        />
      )}

      {/* Main box */}
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={10}
        fill={bgColor}
        stroke={borderColor}
        strokeWidth={isHero ? heroBorderPulse : 1.5}
        style={{
          filter:
            heroGlow > 0
              ? `drop-shadow(0 0 ${15 * heroGlow}px ${accentColor}) drop-shadow(0 0 ${30 * heroGlow}px ${accentColor}50)`
              : "none"
        }}
      />

      {/* Neural network viz inside hero box */}
      {isHero && (
        <NeuralNetworkViz
          width={width - 10}
          height={height - 10}
          accentColor={accentColor}
          active={boxSpring > 0.9}
        />
      )}

      {/* Label */}
      <text
        x={0}
        y={sublabel ? -6 : 4}
        textAnchor="middle"
        fill={isHero ? accentColor : colors.foreground}
        fontFamily={fonts.mono}
        fontSize={labelFontSize}
        fontWeight={isHero ? 600 : 500}
        style={{ textTransform: "uppercase", letterSpacing: "0.06em" }}
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={0}
          y={12}
          textAnchor="middle"
          fill={colors.mutedForeground}
          fontFamily={fonts.sans}
          fontSize={sublabelFontSize}
        >
          {sublabel}
        </text>
      )}
    </g>
  );
};

type OutputBoxProps = {
  label: string;
  emoji: string;
  accentColor: string;
  delay: number;
  x: number;
  y: number;
  index: number;
  boxWidth?: number;
};

const OutputBox: React.FC<OutputBoxProps> = ({
  label,
  emoji,
  accentColor,
  delay,
  x,
  y,
  index,
  boxWidth = 100
}) => {
  const frame = useCurrentFrame();
  const { fps, width: screenWidth } = useVideoConfig();

  const boxSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 10, stiffness: 80 }
  });

  // Slide in from right with overshoot
  const slideX = interpolate(boxSpring, [0, 1], [screenWidth * 0.2, 0], {
    easing: Easing.out(Easing.back(1.3))
  });
  const opacity = interpolate(boxSpring, [0, 1], [0, 1]);
  const popScale = interpolate(boxSpring, [0, 0.5, 1], [0.5, 1.12, 1]); // Pop overshoot

  // Success checkmark animation
  const checkProgress = interpolate(boxSpring, [0.7, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Subtle glow pulse when complete
  const glowPulse = boxSpring > 0.95 ? 0.4 + Math.sin(frame * 0.1 + index) * 0.2 : 0;

  // Fit label text to available space
  const labelMaxWidth = boxWidth - 35; // Account for checkmark and padding
  const { fontSize: fittedFontSize } = fitText({
    text: label,
    withinWidth: labelMaxWidth,
    fontFamily: "JetBrains Mono",
    fontWeight: "500"
  });
  const finalFontSize = Math.min(fittedFontSize, 10);

  const halfWidth = boxWidth / 2;

  return (
    <g
      style={{
        opacity,
        transform: makeTransform([translateX(x + slideX), translateY(y), scale(popScale)])
      }}
    >
      {/* Box with glow */}
      <rect
        x={-halfWidth}
        y={-20}
        width={boxWidth}
        height={40}
        rx={8}
        fill={`${accentColor}15`}
        stroke={accentColor}
        strokeWidth={1.5}
        style={{
          filter: glowPulse > 0 ? `drop-shadow(0 0 ${8 * glowPulse}px ${accentColor})` : "none"
        }}
      />

      {/* Checkmark icon */}
      <g transform={`translate(${-halfWidth + 10}, -8)`}>
        <svg width={16} height={16} viewBox="0 0 16 16">
          <path
            d="M3 8.5L6.5 12L13 4"
            fill="none"
            stroke={colors.successGreen}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={16}
            strokeDashoffset={interpolate(checkProgress, [0, 1], [16, 0])}
          />
        </svg>
      </g>

      {/* Label */}
      <text
        x={-halfWidth + 30}
        y={5}
        fill={accentColor}
        fontFamily={fonts.mono}
        fontSize={finalFontSize}
        style={{ textTransform: "uppercase", letterSpacing: "0.06em" }}
      >
        {label}
      </text>
    </g>
  );
};

// Data particle stream flowing through connection
type DataStreamProps = {
  path: string;
  accentColor: string;
  startFrame: number;
  particleCount?: number;
};

const DataStream: React.FC<DataStreamProps> = ({
  path,
  accentColor,
  startFrame,
  particleCount = 5
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  const pathLength = getLength(path);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    const offset = i * 12;
    const particleFrame = localFrame - offset;
    if (particleFrame < 0) continue;

    const duration = 35;
    const loopFrame = particleFrame % duration;
    const progress = interpolate(loopFrame, [0, duration], [0, 1]);
    const distance = progress * pathLength;

    const point = getPointAtLength(path, Math.min(distance, pathLength - 1));
    const opacity = interpolate(progress, [0, 0.08, 0.92, 1], [0, 0.9, 0.9, 0]);

    // Size varies by particle
    const size = 4 + (i % 3);

    particles.push(
      <Trail key={i} layers={6} lagInFrames={0.15} trailOpacity={0.5}>
        <circle
          cx={point.x}
          cy={point.y}
          r={size}
          fill={accentColor}
          opacity={opacity}
          style={{
            filter: `drop-shadow(0 0 ${size * 1.5}px ${accentColor})`
          }}
        />
      </Trail>
    );
  }

  return <g>{particles}</g>;
};

type AnimatedConnectionProps = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  progress: number;
  accentColor: string;
  curved?: boolean;
};

const AnimatedConnection: React.FC<AnimatedConnectionProps> = ({
  startX,
  startY,
  endX,
  endY,
  progress,
  accentColor,
  curved = false
}) => {
  const frame = useCurrentFrame();
  const midX = (startX + endX) / 2;
  const midY = curved ? Math.min(startY, endY) - 25 : (startY + endY) / 2;

  const pathD = curved
    ? `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`
    : `M ${startX} ${startY} L ${endX} ${endY}`;

  const evolution = evolvePath(progress, pathD);

  // Pulsing glow
  const glowPulse = 0.5 + Math.sin(frame * 0.08) * 0.2;

  return (
    <>
      {/* Background track */}
      <path
        d={pathD}
        fill="none"
        stroke={colors.border}
        strokeWidth={1.5}
        strokeDasharray="5 5"
        opacity={0.35}
      />
      {/* Glow layer */}
      <path
        d={pathD}
        fill="none"
        stroke={accentColor}
        strokeWidth={6}
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
        opacity={0.15 * glowPulse}
        style={{ filter: "blur(3px)" }}
      />
      {/* Animated path */}
      <path
        d={pathD}
        fill="none"
        stroke={accentColor}
        strokeWidth={2}
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
        opacity={0.9}
        style={{
          filter: `drop-shadow(0 0 3px ${accentColor})`
        }}
      />
    </>
  );
};

// Status indicator with blinking
type StatusIndicatorProps = {
  label: string;
  x: number;
  y: number;
  accentColor: string;
  isHighlighted?: boolean;
  delay: number;
  index: number;
  maxLabelWidth?: number;
};

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  label,
  x,
  y,
  accentColor,
  isHighlighted = false,
  delay,
  index,
  maxLabelWidth = 100
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const indicatorSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 200 }
  });

  // Blinking effect
  const blinkPhase = (frame * 0.15 + index * 0.7) % (Math.PI * 2);
  const blink = indicatorSpring > 0.9 ? 0.3 + Math.sin(blinkPhase) * 0.7 : indicatorSpring;

  const dotColor = isHighlighted ? accentColor : colors.mutedForeground;

  // Fit label text
  const { fontSize: fittedFontSize } = fitText({
    text: label,
    withinWidth: maxLabelWidth,
    fontFamily: "JetBrains Mono",
    fontWeight: "500"
  });
  const finalFontSize = Math.min(fittedFontSize, 9);

  return (
    <g
      style={{
        opacity: indicatorSpring,
        transform: makeTransform([translateX(x), translateY(y)])
      }}
    >
      {/* Dot with glow when highlighted */}
      <circle
        cx={0}
        cy={0}
        r={isHighlighted ? 5 : 4}
        fill={dotColor}
        opacity={blink}
        style={{
          filter: isHighlighted ? `drop-shadow(0 0 6px ${accentColor})` : "none"
        }}
      />
      {/* Label */}
      <text
        x={10}
        y={4}
        fill={colors.mutedForeground}
        fontFamily={fonts.mono}
        fontSize={finalFontSize}
        style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}
      >
        {label}
      </text>
    </g>
  );
};

export type CinematicArchitectureProps = {
  accentColor: string;
  layout: LayoutTransform;
};

export const CinematicArchitecture: React.FC<CinematicArchitectureProps> = ({
  accentColor,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  // Calculate available width with safe margins
  const availableWidth = width - SAFE_MARGIN * 2;

  // Scale diagram to fit available width (original design was for ~800px)
  const scaleFactor = Math.min(1, availableWidth / 750);
  const diagramWidth = Math.min(680, availableWidth * 0.95);
  const startX = (width - diagramWidth) / 2;
  const centerY = 115;

  // Calculate proportional spacing based on available width
  const sectionWidth = diagramWidth / 5; // 5 sections: sources, ETL, feature, model, outputs

  // Data sources (left column)
  const dataSources: { label: string; icon: keyof typeof ICONS }[] = [
    { label: "Usage", icon: "usage" },
    { label: "Billing", icon: "billing" },
    { label: "Support", icon: "support" },
    { label: "CRM", icon: "crm" }
  ];
  const sourceBoxWidth = Math.min(95, sectionWidth * 0.85);
  const sourceX = startX + sourceBoxWidth / 2;
  const sourceSpacing = 48;

  // Process boxes positions - evenly distributed across diagram
  const etlX = startX + sectionWidth * 1.2;
  const featureX = startX + sectionWidth * 2.2;
  const modelX = startX + sectionWidth * 3.4;
  const outputX = startX + sectionWidth * 4.5;

  // Box sizes scaled to fit
  const processBoxWidth = Math.min(85, sectionWidth * 0.8);
  const heroBoxWidth = Math.min(105, sectionWidth * 1.0);
  const outputBoxWidth = Math.min(95, sectionWidth * 0.85);

  // Connection paths for data stream - using dynamic box widths
  const sourceConnectX = sourceX + sourceBoxWidth / 2 + 5;
  const etlHalfWidth = processBoxWidth / 2;
  const featureHalfWidth = processBoxWidth / 2;
  const modelHalfWidth = heroBoxWidth / 2;
  const outputHalfWidth = outputBoxWidth / 2;

  const connectionPaths = [
    `M ${sourceConnectX} ${centerY} L ${etlX - etlHalfWidth - 5} ${centerY}`,
    `M ${etlX + etlHalfWidth + 5} ${centerY} L ${featureX - featureHalfWidth - 5} ${centerY}`,
    `M ${featureX + featureHalfWidth + 5} ${centerY} L ${modelX - modelHalfWidth - 5} ${centerY}`,
    `M ${modelX + modelHalfWidth + 5} ${centerY} L ${outputX - outputHalfWidth - 5} ${centerY}`
  ];

  // Connection animation progress
  const conn1Progress = spring({ frame, fps, delay: 20, config: { damping: 200 } });
  const conn2Progress = spring({ frame, fps, delay: 32, config: { damping: 200 } });
  const conn3Progress = spring({ frame, fps, delay: 44, config: { damping: 200 } });
  const conn4Progress = spring({ frame, fps, delay: 58, config: { damping: 200 } });

  // Status indicators
  const statusLabels = ["Daily Refresh", "Real-time Scoring", "Automated Alerts"];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 280,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity: containerSpring * layout.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerSpring, [0, 1], [15, 0]), scale: 1, rotate: 0 },
          layout
        )
      }}
    >
      <svg width="100%" height="100%" style={{ overflow: "visible" }}>
        {/* Architecture label - centered above diagram */}
        <text
          x={width / 2}
          y={15}
          textAnchor="middle"
          fill={colors.mutedForeground}
          fontFamily={fonts.mono}
          fontSize={Math.min(11, availableWidth * 0.015)}
          style={{ textTransform: "uppercase", letterSpacing: "0.12em" }}
          opacity={containerSpring}
        >
          Churn Prediction Architecture
        </text>

        {/* Animated connections */}
        <AnimatedConnection
          startX={sourceConnectX}
          startY={centerY}
          endX={etlX - etlHalfWidth - 5}
          endY={centerY}
          progress={conn1Progress}
          accentColor={accentColor}
        />
        <AnimatedConnection
          startX={etlX + etlHalfWidth + 5}
          startY={centerY}
          endX={featureX - featureHalfWidth - 5}
          endY={centerY}
          progress={conn2Progress}
          accentColor={accentColor}
        />
        <AnimatedConnection
          startX={featureX + featureHalfWidth + 5}
          startY={centerY}
          endX={modelX - modelHalfWidth - 5}
          endY={centerY}
          progress={conn3Progress}
          accentColor={accentColor}
        />
        <AnimatedConnection
          startX={modelX + modelHalfWidth + 5}
          startY={centerY}
          endX={outputX - outputHalfWidth - 5}
          endY={centerY}
          progress={conn4Progress}
          accentColor={accentColor}
        />

        {/* Data streams flowing through - single wave for clarity */}
        <DataStream
          path={connectionPaths[0]}
          accentColor={accentColor}
          startFrame={28}
          particleCount={3}
        />
        <DataStream
          path={connectionPaths[1]}
          accentColor={accentColor}
          startFrame={42}
          particleCount={3}
        />
        <DataStream
          path={connectionPaths[2]}
          accentColor={accentColor}
          startFrame={54}
          particleCount={3}
        />
        <DataStream
          path={connectionPaths[3]}
          accentColor={accentColor}
          startFrame={68}
          particleCount={3}
        />

        {/* Data Sources - fly in from left */}
        {dataSources.map((source, i) => (
          <DataSourceBox
            key={source.label}
            label={source.label}
            icon={source.icon}
            accentColor={accentColor}
            delay={i * 3}
            x={sourceX}
            y={centerY - 72 + i * sourceSpacing}
            index={i}
            boxWidth={sourceBoxWidth}
          />
        ))}

        {/* ETL Box */}
        <ProcessBox
          label="ETL"
          sublabel="Transform"
          accentColor={accentColor}
          delay={14}
          x={etlX}
          y={centerY}
          width={processBoxWidth}
          height={50}
        />

        {/* Feature Store */}
        <ProcessBox
          label="Feature"
          sublabel="Store"
          accentColor={accentColor}
          delay={26}
          x={featureX}
          y={centerY}
          width={processBoxWidth}
          height={50}
        />

        {/* ML Model - Hero box with neural network */}
        <ProcessBox
          label="ML Model"
          sublabel="Risk Score"
          isHero={true}
          accentColor={accentColor}
          delay={38}
          x={modelX}
          y={centerY}
          width={heroBoxWidth}
          height={60}
        />

        {/* Outputs with pop animation */}
        <OutputBox
          label="CRM Fields"
          emoji=""
          accentColor={accentColor}
          delay={52}
          x={outputX}
          y={centerY - 26}
          index={0}
          boxWidth={outputBoxWidth}
        />
        <OutputBox
          label="Slack Alerts"
          emoji=""
          accentColor={accentColor}
          delay={58}
          x={outputX}
          y={centerY + 26}
          index={1}
          boxWidth={outputBoxWidth}
        />

        {/* Status indicators at bottom - evenly spaced */}
        {statusLabels.map((label, i) => {
          const statusCount = statusLabels.length;
          const statusSpacing = Math.min(140, diagramWidth / statusCount);
          const statusTotalWidth = statusSpacing * (statusCount - 1);
          const statusStartX = (width - statusTotalWidth) / 2;
          const maxLabelWidth = statusSpacing - 20;

          return (
            <StatusIndicator
              key={label}
              label={label}
              x={statusStartX + i * statusSpacing}
              y={centerY + 95}
              accentColor={accentColor}
              isHighlighted={i === 1}
              delay={75 + i * 5}
              index={i}
              maxLabelWidth={maxLabelWidth}
            />
          );
        })}
      </svg>

      {/* Hero model pulse rings - scaled to fit */}
      <PulseRing
        centerX={modelX}
        centerY={centerY}
        color={accentColor}
        maxRadius={Math.min(100, heroBoxWidth * 0.9)}
        startFrame={45}
        duration={60}
      />
      <PulseRing
        centerX={modelX}
        centerY={centerY}
        color={accentColor}
        maxRadius={Math.min(70, heroBoxWidth * 0.65)}
        startFrame={60}
        duration={60}
      />
    </div>
  );
};
