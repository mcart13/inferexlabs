import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { Trail } from "@remotion/motion-blur";
import { makeTransform, translateY, scale } from "@remotion/animation-utils";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

/**
 * FlowingPipeline - Data flows through a curved pipeline with energy
 *
 * Visual concept: Instead of boxes connected by arrows (boring!),
 * show data as glowing particles flowing through organic curved paths.
 * Each stage "pulses" when data arrives.
 */

type PipelineStage = {
  id: string;
  label: string;
  icon: string;
  x: number;
  y: number;
};

const STAGES: PipelineStage[] = [
  { id: "ingest", label: "Ingest", icon: "↓", x: 0, y: 0 },
  { id: "analyze", label: "Score", icon: "◈", x: 160, y: 0 },
  { id: "sync", label: "Sync", icon: "⟳", x: 320, y: 0 },
  { id: "alert", label: "Alert", icon: "!", x: 480, y: 0 }
];

// Curved paths connecting stages
const CONNECTION_PATHS = [
  "M 50 0 Q 80 -30 105 0", // Stage 1 to 2
  "M 210 0 Q 240 30 265 0", // Stage 2 to 3
  "M 370 0 Q 400 -25 425 0" // Stage 3 to 4
];

type EnergyParticleProps = {
  pathIndex: number;
  particleIndex: number;
  localFrame: number;
  accentColor: string;
};

const EnergyParticle: React.FC<EnergyParticleProps> = ({
  pathIndex,
  particleIndex,
  localFrame,
  accentColor
}) => {
  const frame = useCurrentFrame();
  const path = CONNECTION_PATHS[pathIndex];

  // Particle timing - staggered based on index
  const startFrame = 40 + pathIndex * 25 + particleIndex * 12;
  const cycleDuration = 35;

  const activeFrame = Math.max(0, localFrame - startFrame);
  if (activeFrame < 0) return null;

  const cycleProgress = (activeFrame % cycleDuration) / cycleDuration;

  // Get point along path
  const pathLength = getLength(path);
  const point = getPointAtLength(path, cycleProgress * pathLength);

  // Offset for the stage position
  const stageX = STAGES[pathIndex].x;

  // Opacity - fade in and out at endpoints
  const opacity = interpolate(cycleProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  // Particle pulses
  const pulseScale = 1 + Math.sin(frame * 0.4 + particleIndex) * 0.15;

  return (
    <Trail layers={4} lagInFrames={0.1} trailOpacity={0.5}>
      <div
        style={{
          position: "absolute",
          left: stageX + point.x - 5,
          top: 35 + point.y - 5,
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: accentColor,
          boxShadow: `0 0 12px ${accentColor}, 0 0 24px ${accentColor}80`,
          opacity,
          transform: `scale(${pulseScale})`
        }}
      />
    </Trail>
  );
};

type StageNodeProps = {
  stage: PipelineStage;
  index: number;
  localFrame: number;
  fps: number;
  accentColor: string;
  isActive: boolean;
};

const StageNode: React.FC<StageNodeProps> = ({
  stage,
  index,
  localFrame,
  fps,
  accentColor,
  isActive
}) => {
  const frame = useCurrentFrame();

  // Staggered entrance
  const entranceDelay = index * 12;
  const entranceProgress = spring({
    frame: localFrame - entranceDelay,
    fps,
    config: { damping: 14, stiffness: 160 }
  });

  // Node pulses when data arrives
  const pulseIntensity = isActive ? 0.15 + Math.sin(frame * 0.15) * 0.1 : 0;

  // Subtle drift
  const driftY = noise2D(`stage-${index}`, frame * 0.008, 0) * 2;

  const nodeSize = 70;

  return (
    <div
      style={{
        position: "absolute",
        left: stage.x,
        top: stage.y,
        width: nodeSize,
        height: nodeSize,
        opacity: entranceProgress,
        transform: makeTransform([
          translateY(interpolate(entranceProgress, [0, 1], [20, 0]) + driftY),
          scale(interpolate(entranceProgress, [0, 1], [0.5, 1]))
        ])
      }}
    >
      {/* Glow behind when active */}
      {isActive && (
        <div
          style={{
            position: "absolute",
            inset: -15,
            background: `radial-gradient(circle, ${accentColor}40 0%, transparent 70%)`,
            filter: "blur(10px)"
          }}
        />
      )}

      {/* Node circle */}
      <svg width={nodeSize} height={nodeSize} viewBox="0 0 70 70">
        <defs>
          <filter id={`glow-${index}`}>
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer ring */}
        <circle
          cx={35}
          cy={35}
          r={32}
          fill="none"
          stroke={isActive ? accentColor : colors.border}
          strokeWidth={isActive ? 2.5 : 1.5}
          filter={isActive ? `url(#glow-${index})` : undefined}
          opacity={isActive ? 1 : 0.6}
        />

        {/* Inner fill */}
        <circle cx={35} cy={35} r={28} fill={colors.surfaceElevated} opacity={0.9} />

        {/* Pulse ring when active */}
        {isActive && (
          <circle
            cx={35}
            cy={35}
            r={32 + pulseIntensity * 10}
            fill="none"
            stroke={accentColor}
            strokeWidth={1}
            opacity={pulseIntensity * 2}
          />
        )}

        {/* Icon */}
        <text
          x={35}
          y={38}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={isActive ? accentColor : colors.cream}
          fontSize={index === 1 ? 18 : 20}
          fontFamily={fonts.mono}
          fontWeight={600}
        >
          {stage.icon}
        </text>
      </svg>

      {/* Label below */}
      <div
        style={{
          position: "absolute",
          top: nodeSize + 8,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: fonts.mono,
          fontSize: 10,
          color: isActive ? accentColor : colors.mutedForeground,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          whiteSpace: "nowrap",
          opacity: interpolate(entranceProgress, [0.5, 1], [0, 1], {
            extrapolateLeft: "clamp"
          })
        }}
      >
        {stage.label}
      </div>
    </div>
  );
};

type FlowingPipelineProps = {
  accentColor: string;
  layout: LayoutTransform;
  localFrame?: number;
};

export const FlowingPipeline: React.FC<FlowingPipelineProps> = ({
  accentColor,
  layout,
  localFrame: propLocalFrame
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = propLocalFrame ?? frame;

  // Container entrance
  const containerProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 200 }
  });

  // Determine active stage based on time
  const activeIndex = Math.min(
    3,
    Math.floor(
      interpolate(localFrame, [50, 100], [0, 4], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      })
    )
  );

  const totalWidth = 550;
  const totalHeight = 120;

  return (
    <div
      style={{
        position: "relative",
        width: totalWidth,
        height: totalHeight,
        opacity: containerProgress * layout.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerProgress, [0, 1], [20, 0]), scale: 1, rotate: 0 },
          layout
        )
      }}
    >
      {/* Connection paths - drawn with evolvePath */}
      <svg
        width={totalWidth}
        height={totalHeight}
        viewBox={`0 0 ${totalWidth} ${totalHeight}`}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <filter id="pathGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {CONNECTION_PATHS.map((path, i) => {
          const drawDelay = 20 + i * 20;
          const drawProgress = interpolate(localFrame - drawDelay, [0, 25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic)
          });

          const evolution = evolvePath(drawProgress, path);
          const stageX = STAGES[i].x;

          return (
            <g key={i} transform={`translate(${stageX}, 35)`}>
              {/* Background track */}
              <path
                d={path}
                fill="none"
                stroke={colors.border}
                strokeWidth={1}
                strokeDasharray="4 4"
                opacity={0.3}
              />

              {/* Glowing path */}
              <path
                d={path}
                fill="none"
                stroke={accentColor}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray={evolution.strokeDasharray}
                strokeDashoffset={evolution.strokeDashoffset}
                filter="url(#pathGlow)"
              />
            </g>
          );
        })}
      </svg>

      {/* Stage nodes */}
      {STAGES.map((stage, i) => (
        <StageNode
          key={stage.id}
          stage={stage}
          index={i}
          localFrame={localFrame}
          fps={fps}
          accentColor={accentColor}
          isActive={i === activeIndex}
        />
      ))}

      {/* Energy particles */}
      {CONNECTION_PATHS.map((_, pathIndex) =>
        [0, 1, 2].map((particleIndex) => (
          <EnergyParticle
            key={`${pathIndex}-${particleIndex}`}
            pathIndex={pathIndex}
            particleIndex={particleIndex}
            localFrame={localFrame}
            accentColor={accentColor}
          />
        ))
      )}

      {/* Status indicator */}
      <div
        style={{
          position: "absolute",
          bottom: -20,
          right: 0,
          display: "flex",
          alignItems: "center",
          gap: 6,
          opacity: interpolate(localFrame, [80, 100], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: colors.successGreen,
            boxShadow: `0 0 8px ${colors.successGreen}`
          }}
        />
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 9,
            color: colors.mutedForeground,
            textTransform: "uppercase",
            letterSpacing: "0.1em"
          }}
        >
          Real-time
        </span>
      </div>
    </div>
  );
};
