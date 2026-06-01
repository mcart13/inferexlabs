import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing
} from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { Trail } from "@remotion/motion-blur";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

/**
 * EnhancedPipelineDiagram - Dramatic transformation pipeline
 *
 * Features:
 * - Boxes that ASSEMBLE (scale from 0, snap into place with spring bounce)
 * - Glowing connection lines that DRAW IN with energy
 * - Data packets (with motion blur) flowing through the pipeline
 * - Each stage lights up sequentially
 * - Satisfying "snap" feel using spring physics
 */

const PIPELINE_STAGES = [
  { id: "features", label: "Daily Features", description: "Real-time signals" },
  { id: "risk", label: "Risk Score", description: "ML-powered" },
  { id: "sync", label: "CRM Sync", description: "Auto-updated" },
  { id: "alerts", label: "Alerts", description: "Slack/Email" },
];

const BOX_WIDTH = 110;
const BOX_HEIGHT = 70;
const BOX_GAP = 50;
const TOTAL_WIDTH = PIPELINE_STAGES.length * BOX_WIDTH + (PIPELINE_STAGES.length - 1) * BOX_GAP;

type PipelineBoxProps = {
  stage: typeof PIPELINE_STAGES[number];
  index: number;
  localFrame: number;
  fps: number;
  accentColor: string;
  isActive: boolean;
};

const PipelineBox: React.FC<PipelineBoxProps> = ({
  stage,
  index,
  localFrame,
  fps,
  accentColor,
  isActive
}) => {
  const frame = useCurrentFrame();

  // Staggered snap entrance with bouncy spring
  const entranceDelay = index * 12;
  const entranceProgress = spring({
    frame: localFrame - entranceDelay,
    fps,
    config: { damping: 12, stiffness: 200 } // Snappy with slight bounce
  });

  // Box assembles from below with scale
  const boxScale = interpolate(entranceProgress, [0, 1], [0.3, 1]);
  const boxY = interpolate(entranceProgress, [0, 1], [30, 0]);
  const boxOpacity = interpolate(entranceProgress, [0, 0.3, 1], [0, 0.5, 1]);

  // Active glow pulse
  const activeGlow = isActive
    ? 0.4 + Math.sin(frame * 0.12) * 0.15
    : 0.1;

  // Determine if this is the "Risk Score" highlight box
  const isHighlight = index === 1;
  const borderColor = isHighlight ? accentColor : `${accentColor}60`;
  const bgColor = isHighlight ? `${accentColor}12` : colors.surfaceElevated;

  // Subtle hover drift
  const driftX = noise2D(`box-${index}`, frame * 0.008, 0) * 2;
  const driftY = noise2D(`box-${index}-y`, frame * 0.006, 1) * 1.5;

  const x = index * (BOX_WIDTH + BOX_GAP);

  return (
    <g
      style={{
        transform: makeTransform([
          translateX(x + driftX),
          translateY(boxY + driftY),
          scale(boxScale)
        ]),
        opacity: boxOpacity,
        transformOrigin: `${x + BOX_WIDTH / 2}px ${BOX_HEIGHT / 2}px`
      }}
    >
      {/* Glow behind box */}
      <rect
        x={x - 8}
        y={-8}
        width={BOX_WIDTH + 16}
        height={BOX_HEIGHT + 16}
        rx={14}
        fill={isActive ? accentColor : "transparent"}
        opacity={activeGlow * 0.3}
        filter="url(#boxBlur)"
      />

      {/* Box background */}
      <rect
        x={x}
        y={0}
        width={BOX_WIDTH}
        height={BOX_HEIGHT}
        rx={10}
        fill={bgColor}
        stroke={borderColor}
        strokeWidth={isHighlight ? 2 : 1.5}
      />

      {/* Label */}
      <text
        x={x + BOX_WIDTH / 2}
        y={BOX_HEIGHT / 2 - 6}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={isHighlight ? accentColor : colors.cream}
        fontFamily={fonts.mono}
        fontSize={11}
        fontWeight={isHighlight ? 600 : 500}
      >
        {stage.label.split(" ")[0]}
      </text>
      {stage.label.split(" ")[1] && (
        <text
          x={x + BOX_WIDTH / 2}
          y={BOX_HEIGHT / 2 + 10}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={isHighlight ? accentColor : colors.cream}
          fontFamily={fonts.mono}
          fontSize={11}
          fontWeight={isHighlight ? 600 : 500}
        >
          {stage.label.split(" ")[1]}
        </text>
      )}

      {/* Active indicator dot */}
      {isActive && (
        <circle
          cx={x + BOX_WIDTH / 2}
          cy={BOX_HEIGHT + 12}
          r={4}
          fill={accentColor}
          opacity={0.5 + Math.sin(frame * 0.15) * 0.3}
        >
          <animate
            attributeName="r"
            values="4;6;4"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
      )}
    </g>
  );
};

type ConnectionLineProps = {
  fromIndex: number;
  toIndex: number;
  localFrame: number;
  fps: number;
  accentColor: string;
};

const ConnectionLine: React.FC<ConnectionLineProps> = ({
  fromIndex,
  toIndex,
  localFrame,
  fps,
  accentColor
}) => {
  const frame = useCurrentFrame();

  // Line draws in after boxes appear
  const drawDelay = (fromIndex + 1) * 12 + 8;
  const drawProgress = interpolate(
    localFrame - drawDelay,
    [0, 20],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic)
    }
  );

  // Line coordinates
  const x1 = fromIndex * (BOX_WIDTH + BOX_GAP) + BOX_WIDTH + 4;
  const y1 = BOX_HEIGHT / 2;
  const x2 = toIndex * (BOX_WIDTH + BOX_GAP) - 4;
  const y2 = BOX_HEIGHT / 2;

  // Create path for evolvePath
  const linePath = `M ${x1} ${y1} L ${x2} ${y2}`;
  const lineLength = getLength(linePath);

  // Use evolvePath for drawing animation
  const evolution = evolvePath(drawProgress, linePath);

  // Energy glow on the line
  const glowOpacity = drawProgress > 0.5
    ? 0.4 + Math.sin(frame * 0.1 + fromIndex) * 0.2
    : 0;

  return (
    <g>
      {/* Background track */}
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={colors.border}
        strokeWidth={1}
        strokeDasharray="4 4"
        opacity={0.3}
      />

      {/* Glow layer */}
      <line
        x1={x1}
        y1={y1}
        x2={interpolate(drawProgress, [0, 1], [x1, x2])}
        y2={y2}
        stroke={accentColor}
        strokeWidth={8}
        strokeLinecap="round"
        opacity={glowOpacity}
        filter="url(#lineBlur)"
      />

      {/* Main line with drawing animation */}
      <path
        d={linePath}
        fill="none"
        stroke={accentColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
      />

      {/* Arrow head */}
      {drawProgress > 0.8 && (
        <polygon
          points={`${x2 + 2},${y1} ${x2 - 6},${y1 - 5} ${x2 - 6},${y1 + 5}`}
          fill={accentColor}
          opacity={interpolate(drawProgress, [0.8, 1], [0, 1])}
        />
      )}
    </g>
  );
};

type EnergyPacketProps = {
  fromIndex: number;
  toIndex: number;
  localFrame: number;
  packetIndex: number;
  accentColor: string;
};

const EnergyPacket: React.FC<EnergyPacketProps> = ({
  fromIndex,
  toIndex,
  localFrame,
  packetIndex,
  accentColor
}) => {
  // Packets start flowing after lines are drawn
  const flowStartFrame = (fromIndex + 1) * 12 + 30;
  const cycleDuration = 50;
  const cycleFrame = Math.max(0, localFrame - flowStartFrame - packetIndex * 15);

  if (cycleFrame < 0) return null;

  const cycleProgress = (cycleFrame % cycleDuration) / cycleDuration;

  // Position along the line
  const x1 = fromIndex * (BOX_WIDTH + BOX_GAP) + BOX_WIDTH + 4;
  const x2 = toIndex * (BOX_WIDTH + BOX_GAP) - 4;
  const y = BOX_HEIGHT / 2;

  const x = interpolate(cycleProgress, [0, 1], [x1, x2]);
  const opacity = interpolate(cycleProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <Trail layers={6} lagInFrames={0.15} trailOpacity={0.5}>
      <div
        style={{
          position: "absolute",
          left: x - 4,
          top: y - 4,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: accentColor,
          boxShadow: `0 0 12px ${accentColor}`,
          opacity
        }}
      />
    </Trail>
  );
};

type EnhancedPipelineDiagramProps = {
  accentColor: string;
  layout: LayoutTransform;
  localFrame?: number;
};

export const EnhancedPipelineDiagram: React.FC<EnhancedPipelineDiagramProps> = ({
  accentColor,
  layout,
  localFrame: propLocalFrame
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Use prop localFrame if provided, otherwise use frame directly
  const localFrame = propLocalFrame ?? frame;

  // Container entrance
  const containerProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 200 }
  });

  // Determine which box is "active" based on frame
  const activeIndex = Math.min(
    3,
    Math.floor(interpolate(localFrame, [50, 110], [0, 4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  );

  return (
    <div
      style={{
        opacity: containerProgress * layout.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerProgress, [0, 1], [20, 0]), scale: 1, rotate: 0 },
          layout
        ),
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}
    >
      {/* SVG for boxes and connections */}
      <svg
        width={TOTAL_WIDTH + 40}
        height={BOX_HEIGHT + 60}
        viewBox={`-20 -20 ${TOTAL_WIDTH + 40} ${BOX_HEIGHT + 60}`}
        style={{ overflow: "visible" }}
      >
        <defs>
          <filter id="boxBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="lineBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* Connection lines (drawn first, behind boxes) */}
        {[0, 1, 2].map((i) => (
          <ConnectionLine
            key={`conn-${i}`}
            fromIndex={i}
            toIndex={i + 1}
            localFrame={localFrame}
            fps={fps}
            accentColor={accentColor}
          />
        ))}

        {/* Pipeline boxes */}
        {PIPELINE_STAGES.map((stage, index) => (
          <PipelineBox
            key={stage.id}
            stage={stage}
            index={index}
            localFrame={localFrame}
            fps={fps}
            accentColor={accentColor}
            isActive={index === activeIndex}
          />
        ))}
      </svg>

      {/* Energy packets (as HTML elements with motion blur) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          width: TOTAL_WIDTH + 40,
          height: BOX_HEIGHT + 60,
          marginLeft: -(TOTAL_WIDTH + 40) / 2 + 20,
          pointerEvents: "none"
        }}
      >
        {[0, 1, 2].map((connectionIndex) =>
          [0, 1].map((packetIndex) => (
            <EnergyPacket
              key={`packet-${connectionIndex}-${packetIndex}`}
              fromIndex={connectionIndex}
              toIndex={connectionIndex + 1}
              localFrame={localFrame}
              packetIndex={packetIndex}
              accentColor={accentColor}
            />
          ))
        )}
      </div>

      {/* Stage labels below */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: TOTAL_WIDTH,
          marginTop: 24,
          paddingLeft: 10,
          paddingRight: 10,
          opacity: interpolate(localFrame, [60, 80], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        {PIPELINE_STAGES.map((stage, i) => (
          <div
            key={stage.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              width: BOX_WIDTH,
              opacity: interpolate(localFrame, [65 + i * 6, 80 + i * 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              })
            }}
          >
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 9,
                color: i === 1 ? accentColor : colors.mutedForeground,
                textTransform: "uppercase",
                letterSpacing: "0.12em"
              }}
            >
              {stage.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
