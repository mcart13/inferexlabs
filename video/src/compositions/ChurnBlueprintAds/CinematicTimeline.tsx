import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { makeTransform, translateX, translateY, scale } from "@remotion/animation-utils";
import { Trail } from "@remotion/motion-blur";
import { fitText } from "@remotion/layout-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { PulseRing } from "../../components/Motion";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

// Safe padding to prevent content from touching edges
const SAFE_MARGIN = 40;

type TimelineNodeConfig = {
  label: string;
  sublabel: string;
  isHero?: boolean;
};

const NODES: TimelineNodeConfig[] = [
  { label: "Today", sublabel: "Signals Detected" },
  { label: "60 Days", sublabel: "Risk Predicted", isHero: true },
  { label: "Renewal", sublabel: "Churn Prevented" }
];

type CinematicNodeProps = {
  config: TimelineNodeConfig;
  x: number;
  y: number;
  accentColor: string;
  delay: number;
  showPulse: boolean;
};

const CinematicNode: React.FC<CinematicNodeProps> = ({
  config,
  x,
  y,
  accentColor,
  delay,
  showPulse
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodeSpring = spring({
    frame,
    fps,
    delay,
    config: config.isHero
      ? { damping: 10, stiffness: 60 } // Extra bouncy entrance for hero
      : { damping: 200 }
  });

  const nodeY = interpolate(nodeSpring, [0, 1], [40, 0]);
  const nodeScale = interpolate(nodeSpring, [0, 1], [0.5, 1]);
  const nodeOpacity = interpolate(nodeSpring, [0, 1], [0, 1]);

  // Hero node dramatic pulsing with multiple frequencies
  const heroGlow =
    config.isHero && nodeSpring > 0.9
      ? 0.6 + Math.sin(frame * 0.12) * 0.2 + Math.sin(frame * 0.05) * 0.15
      : 0;

  const heroScale = config.isHero && nodeSpring > 0.9 ? 1 + Math.sin(frame * 0.1) * 0.04 : 1;

  // Inner rotation for hero node
  const heroInnerRotation = config.isHero && nodeSpring > 0.9 ? frame * 1.5 : 0;

  const nodeSize = config.isHero ? 70 : 48;
  const innerSize = config.isHero ? 24 : 14;
  const borderWidth = config.isHero ? 3 : 2;

  return (
    <g
      style={{
        opacity: nodeOpacity,
        transform: makeTransform([
          translateX(x),
          translateY(y + nodeY),
          scale(nodeScale * heroScale)
        ]),
        transformOrigin: `${x}px ${y}px`
      }}
    >
      {/* Outer ring with glow */}
      <circle
        cx={0}
        cy={0}
        r={nodeSize / 2}
        fill={config.isHero ? `${accentColor}25` : "transparent"}
        stroke={config.isHero ? accentColor : colors.mutedForeground}
        strokeWidth={borderWidth}
        style={{
          filter:
            heroGlow > 0
              ? `drop-shadow(0 0 ${20 * heroGlow}px ${accentColor}) drop-shadow(0 0 ${40 * heroGlow}px ${accentColor}50)`
              : "none"
        }}
      />

      {/* Spinning inner detail for hero */}
      {config.isHero && (
        <g style={{ transform: `rotate(${heroInnerRotation}deg)`, transformOrigin: "center" }}>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={-2}
              y={-innerSize * 0.8}
              width={4}
              height={8}
              fill={accentColor}
              opacity={0.4}
              style={{
                transform: `rotate(${i * 90}deg)`,
                transformOrigin: "center"
              }}
            />
          ))}
        </g>
      )}

      {/* Inner filled circle */}
      <circle
        cx={0}
        cy={0}
        r={innerSize / 2}
        fill={config.isHero ? accentColor : colors.mutedForeground}
        style={{
          filter: heroGlow > 0 ? `drop-shadow(0 0 ${12 * heroGlow}px ${accentColor})` : "none"
        }}
      />

      {/* Label above */}
      <text
        x={0}
        y={-nodeSize / 2 - 20}
        textAnchor="middle"
        fill={config.isHero ? accentColor : colors.foreground}
        fontFamily={fonts.mono}
        fontSize={config.isHero ? 18 : 14}
        fontWeight={config.isHero ? 600 : 500}
        style={{ textTransform: "uppercase", letterSpacing: "0.12em" }}
      >
        {config.label}
      </text>

      {/* Sublabel below */}
      <text
        x={0}
        y={nodeSize / 2 + 28}
        textAnchor="middle"
        fill={colors.mutedForeground}
        fontFamily={fonts.sans}
        fontSize={12}
      >
        {config.sublabel}
      </text>
    </g>
  );
};

type AnimatedPathProps = {
  d: string;
  progress: number;
  accentColor: string;
};

const AnimatedPath: React.FC<AnimatedPathProps> = ({ d, progress, accentColor }) => {
  const frame = useCurrentFrame();
  const evolution = evolvePath(progress, d);

  // Glowing effect intensity
  const glowPulse = 0.6 + Math.sin(frame * 0.1) * 0.2;

  return (
    <>
      {/* Background dashed track */}
      <path
        d={d}
        fill="none"
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={0.4}
      />
      {/* Glow layer */}
      <path
        d={d}
        fill="none"
        stroke={accentColor}
        strokeWidth={6}
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
        opacity={0.2 * glowPulse}
        style={{
          filter: "blur(4px)"
        }}
      />
      {/* Animated foreground */}
      <path
        d={d}
        fill="none"
        stroke={accentColor}
        strokeWidth={2.5}
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
        style={{
          filter: `drop-shadow(0 0 3px ${accentColor})`
        }}
      />
    </>
  );
};

type EnergyDotProps = {
  path: string;
  accentColor: string;
  startFrame: number;
  duration: number;
  size?: number;
  trailLayers?: number;
};

const EnergyDot: React.FC<EnergyDotProps> = ({
  path,
  accentColor,
  startFrame,
  duration,
  size = 6,
  trailLayers = 8
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  const pathLength = getLength(path);
  const loopFrame = localFrame % duration;
  const progress = interpolate(loopFrame, [0, duration], [0, 1]);
  const distance = progress * pathLength;

  const point = getPointAtLength(path, distance);
  const opacity = interpolate(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <Trail layers={trailLayers} lagInFrames={0.18} trailOpacity={0.6}>
      <circle
        cx={point.x}
        cy={point.y}
        r={size}
        fill={accentColor}
        opacity={opacity}
        style={{
          filter: `drop-shadow(0 0 ${size * 2}px ${accentColor}) drop-shadow(0 0 ${size}px ${accentColor})`
        }}
      />
    </Trail>
  );
};

// Scan-line effect for prediction window
type ScanLineEffectProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  accentColor: string;
  startFrame: number;
};

const ScanLineEffect: React.FC<ScanLineEffectProps> = ({
  x,
  y,
  width,
  height,
  accentColor,
  startFrame
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  const scanDuration = 60;
  const loopFrame = localFrame % scanDuration;
  const scanY = interpolate(loopFrame, [0, scanDuration], [y, y + height]);
  const scanOpacity = interpolate(
    loopFrame,
    [0, scanDuration * 0.1, scanDuration * 0.9, scanDuration],
    [0, 0.6, 0.6, 0]
  );

  return (
    <g>
      {/* Scan line */}
      <line
        x1={x}
        y1={scanY}
        x2={x + width}
        y2={scanY}
        stroke={accentColor}
        strokeWidth={2}
        opacity={scanOpacity}
        style={{
          filter: `drop-shadow(0 0 8px ${accentColor})`
        }}
      />
      {/* Trailing glow */}
      <rect
        x={x}
        y={scanY - 20}
        width={width}
        height={20}
        fill={`url(#scanGradient-${startFrame})`}
        opacity={scanOpacity * 0.5}
      />
      <defs>
        <linearGradient id={`scanGradient-${startFrame}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </g>
  );
};

type PredictionWindowBracketProps = {
  x1: number;
  x2: number;
  y: number;
  accentColor: string;
  delay: number;
  maxWidth: number;
};

const PredictionWindowBracket: React.FC<PredictionWindowBracketProps> = ({
  x1,
  x2,
  y,
  accentColor,
  delay,
  maxWidth
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bracketSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 200 }
  });

  const labelSpring = spring({
    frame,
    fps,
    delay: delay + 10,
    config: { damping: 12, stiffness: 80 }
  });

  const bracketWidth = interpolate(bracketSpring, [0, 1], [0, x2 - x1]);
  const centerX = (x1 + x2) / 2;

  // Animated bracket path
  const bracketPath = `M ${x1} ${y + 25} L ${x1} ${y + 42} L ${x1 + bracketWidth} ${y + 42} L ${x1 + bracketWidth} ${y + 25}`;
  const bracketEvolution = evolvePath(bracketSpring, bracketPath);

  // Pill glow effect
  const pillGlow = labelSpring > 0.9 ? 0.5 + Math.sin(frame * 0.1) * 0.2 : 0;

  // Label scale bounce
  const labelScale = interpolate(labelSpring, [0, 0.7, 1], [0.8, 1.05, 1]);

  // Fit text to available width with padding
  const labelText = "60-Day Prediction Window";
  const pillMaxWidth = Math.min(220, maxWidth - SAFE_MARGIN * 2);
  const textMaxWidth = pillMaxWidth - 24; // Account for pill padding

  const { fontSize: fittedFontSize } = fitText({
    text: labelText,
    withinWidth: textMaxWidth,
    fontFamily: "JetBrains Mono",
    fontWeight: "500"
  });

  const finalFontSize = Math.min(fittedFontSize, 12);
  const pillWidth = Math.min(pillMaxWidth, textMaxWidth + 24);

  return (
    <g>
      {/* Scan line effect within bracket area */}
      <ScanLineEffect
        x={x1}
        y={y - 30}
        width={x2 - x1}
        height={60}
        accentColor={accentColor}
        startFrame={delay + 20}
      />

      {/* Bracket lines with glow */}
      <path
        d={bracketPath}
        fill="none"
        stroke={accentColor}
        strokeWidth={2.5}
        strokeDasharray={bracketEvolution.strokeDasharray}
        strokeDashoffset={bracketEvolution.strokeDashoffset}
        opacity={0.8}
        style={{
          filter: `drop-shadow(0 0 4px ${accentColor})`
        }}
      />

      {/* Label pill */}
      <g
        style={{
          opacity: labelSpring,
          transform: makeTransform([
            translateY(interpolate(labelSpring, [0, 1], [-15, 0])),
            scale(labelScale)
          ]),
          transformOrigin: `${centerX}px ${y + 58}px`
        }}
      >
        <rect
          x={centerX - pillWidth / 2}
          y={y + 52}
          width={pillWidth}
          height={32}
          rx={6}
          fill={`${accentColor}20`}
          stroke={accentColor}
          strokeWidth={1.5}
          style={{
            filter: pillGlow > 0 ? `drop-shadow(0 0 ${10 * pillGlow}px ${accentColor})` : "none"
          }}
        />
        <text
          x={centerX}
          y={y + 73}
          textAnchor="middle"
          fill={accentColor}
          fontFamily={fonts.mono}
          fontSize={finalFontSize}
          fontWeight={500}
          style={{ textTransform: "uppercase", letterSpacing: "0.12em" }}
        >
          {labelText}
        </text>
      </g>
    </g>
  );
};

type SignalIndicatorProps = {
  label: string;
  x: number;
  y: number;
  accentColor: string;
  delay: number;
  index: number;
  maxLabelWidth?: number;
};

const SignalIndicator: React.FC<SignalIndicatorProps> = ({
  label,
  x,
  y,
  accentColor,
  delay,
  index,
  maxLabelWidth = 50
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const indicatorSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 15, stiffness: 120 }
  });

  // Sequential heartbeat pulse - each indicator pulses in sequence
  const heartbeatPhase = (frame * 0.15 + index * 0.8) % (Math.PI * 2);
  const heartbeat =
    indicatorSpring > 0.9 ? Math.max(0, Math.sin(heartbeatPhase)) * 0.8 + 0.2 : indicatorSpring;

  // Scale pulse with heartbeat
  const pulseScale = 1 + (heartbeat - 0.5) * 0.15;

  // Fit label text to prevent overflow
  const { fontSize: fittedFontSize } = fitText({
    text: label,
    withinWidth: maxLabelWidth,
    fontFamily: "JetBrains Mono",
    fontWeight: "500"
  });

  const finalFontSize = Math.min(fittedFontSize, 11);
  // Position signal bars based on label width (rough estimate)
  const signalBarsOffset = Math.min(60, maxLabelWidth + 14);

  return (
    <g
      style={{
        opacity: indicatorSpring,
        transform: makeTransform([
          translateX(x),
          translateY(y + interpolate(indicatorSpring, [0, 1], [15, 0]))
        ])
      }}
    >
      {/* Pulse ring behind dot */}
      <circle
        cx={0}
        cy={0}
        r={8 + heartbeat * 6}
        fill="none"
        stroke={accentColor}
        strokeWidth={1}
        opacity={heartbeat * 0.3}
      />

      {/* Main dot */}
      <circle
        cx={0}
        cy={0}
        r={5 * pulseScale}
        fill={accentColor}
        opacity={heartbeat}
        style={{
          filter: `drop-shadow(0 0 ${4 + heartbeat * 4}px ${accentColor})`
        }}
      />

      {/* Label */}
      <text
        x={14}
        y={4}
        fill={colors.mutedForeground}
        fontFamily={fonts.mono}
        fontSize={finalFontSize}
        style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}
      >
        {label}
      </text>

      {/* Mini signal bars */}
      <g transform={`translate(${signalBarsOffset}, -4)`}>
        {[0, 1, 2].map((barIndex) => {
          const barHeight = 4 + barIndex * 3;
          const barPhase = (frame * 0.2 + index + barIndex * 0.3) % (Math.PI * 2);
          const barOpacity = 0.3 + Math.sin(barPhase) * 0.4;

          return (
            <rect
              key={barIndex}
              x={barIndex * 5}
              y={10 - barHeight}
              width={3}
              height={barHeight}
              fill={accentColor}
              opacity={indicatorSpring > 0.9 ? barOpacity : indicatorSpring * 0.5}
              rx={1}
            />
          );
        })}
      </g>
    </g>
  );
};

export type CinematicTimelineProps = {
  accentColor: string;
  layout: LayoutTransform;
};

export const CinematicTimeline: React.FC<CinematicTimelineProps> = ({ accentColor, layout }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  // Calculate available width with safe margins
  const availableWidth = width - SAFE_MARGIN * 2;

  // Node positions - scale timeline to fit available width
  const timelineWidth = Math.min(520, availableWidth * 0.85);
  const startX = (width - timelineWidth) / 2;
  const nodeSpacing = timelineWidth / 2;
  const nodeY = 140;

  const nodePositions = [
    { x: startX, y: nodeY },
    { x: startX + nodeSpacing, y: nodeY },
    { x: startX + timelineWidth, y: nodeY }
  ];

  // Curved connector paths
  const path1 = `M ${nodePositions[0].x + 30} ${nodeY} Q ${nodePositions[0].x + nodeSpacing / 2} ${nodeY - 35} ${nodePositions[1].x - 40} ${nodeY}`;
  const path2 = `M ${nodePositions[1].x + 40} ${nodeY} Q ${nodePositions[1].x + nodeSpacing / 2} ${nodeY - 35} ${nodePositions[2].x - 30} ${nodeY}`;

  // Connector animation progress
  const connector1Progress = spring({
    frame,
    fps,
    delay: 15,
    config: { damping: 200 }
  });

  const connector2Progress = spring({
    frame,
    fps,
    delay: 35,
    config: { damping: 200 }
  });

  // Signal indicators - center them properly below timeline
  const signals = ["Usage", "Billing", "Support"];
  const signalCount = signals.length;
  const signalSpacing = Math.min(90, (timelineWidth - 40) / signalCount);
  const signalsWidth = signalSpacing * (signalCount - 1);
  const signalStartX = (width - signalsWidth) / 2;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 300,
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
        {/* Animated connectors */}
        <AnimatedPath d={path1} progress={connector1Progress} accentColor={accentColor} />
        <AnimatedPath d={path2} progress={connector2Progress} accentColor={accentColor} />

        {/* Energy dots flowing through connections */}
        <EnergyDot
          path={path1}
          accentColor={accentColor}
          startFrame={25}
          duration={45}
          size={6}
          trailLayers={8}
        />
        <EnergyDot
          path={path2}
          accentColor={accentColor}
          startFrame={45}
          duration={45}
          size={6}
          trailLayers={8}
        />

        {/* Timeline nodes */}
        {NODES.map((node, i) => (
          <CinematicNode
            key={node.label}
            config={node}
            x={nodePositions[i].x}
            y={nodePositions[i].y}
            accentColor={accentColor}
            delay={i * 12}
            showPulse={i === 0}
          />
        ))}

        {/* Prediction window bracket */}
        <PredictionWindowBracket
          x1={nodePositions[0].x}
          x2={nodePositions[1].x}
          y={nodeY}
          accentColor={accentColor}
          delay={50}
          maxWidth={availableWidth}
        />

        {/* Signal indicators with sequential heartbeat - centered below timeline */}
        {signals.map((signal, i) => (
          <SignalIndicator
            key={signal}
            label={signal}
            x={signalStartX + i * signalSpacing}
            y={nodeY + 105}
            accentColor={accentColor}
            delay={60 + i * 6}
            index={i}
            maxLabelWidth={signalSpacing - 30}
          />
        ))}
      </svg>

      {/* Hero node (60 Days) pulse ring */}
      <PulseRing
        centerX={nodePositions[1].x}
        centerY={nodeY}
        color={accentColor}
        maxRadius={80}
        startFrame={28}
        duration={55}
      />
    </div>
  );
};
