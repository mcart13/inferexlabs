import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { evolvePath } from "@remotion/paths";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

type BoxProps = {
  label: string;
  sublabel?: string;
  icon?: string;
  isAccent?: boolean;
  accentColor: string;
  delay: number;
  width?: number;
  height?: number;
};

const ArchBox: React.FC<BoxProps> = ({
  label,
  sublabel,
  icon,
  isAccent = false,
  accentColor,
  delay,
  width = 120,
  height = 70
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boxSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 200 }
  });

  const bgColor = isAccent ? `${accentColor}12` : colors.surfaceElevated;
  const borderColor = isAccent ? `${accentColor}80` : colors.border;
  const labelColor = isAccent ? accentColor : colors.foreground;

  return (
    <div
      style={{
        width,
        height,
        background: bgColor,
        border: `1.5px solid ${borderColor}`,
        borderRadius: 8,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        opacity: boxSpring,
        transform: `translateY(${interpolate(boxSpring, [0, 1], [15, 0])}px) scale(${interpolate(boxSpring, [0, 1], [0.95, 1])})`,
        boxShadow: isAccent ? `0 4px 20px ${accentColor}15` : "none"
      }}
    >
      {icon && (
        <div style={{ fontSize: 16, marginBottom: 2 }}>{icon}</div>
      )}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 11,
          fontWeight: 500,
          color: labelColor,
          textAlign: "center",
          textTransform: "uppercase",
          letterSpacing: "0.08em"
        }}
      >
        {label}
      </div>
      {sublabel && (
        <div
          style={{
            fontFamily: fonts.sans,
            fontSize: 9,
            color: colors.mutedForeground,
            textAlign: "center"
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
};

type DataSourceBoxProps = {
  sources: string[];
  accentColor: string;
  delay: number;
};

const DataSourcesStack: React.FC<DataSourceBoxProps> = ({
  sources,
  accentColor,
  delay
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6
      }}
    >
      {sources.map((source, i) => {
        const sourceSpring = spring({
          frame,
          fps,
          delay: delay + i * 3,
          config: { damping: 200 }
        });

        return (
          <div
            key={source}
            style={{
              background: colors.surfaceElevated,
              border: `1px solid ${colors.border}`,
              borderRadius: 6,
              padding: "8px 14px",
              fontFamily: fonts.mono,
              fontSize: 10,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              opacity: sourceSpring,
              transform: `translateX(${interpolate(sourceSpring, [0, 1], [-10, 0])}px)`
            }}
          >
            {source}
          </div>
        );
      })}
    </div>
  );
};

type OutputBoxProps = {
  outputs: { label: string; icon: string }[];
  accentColor: string;
  delay: number;
};

const OutputsStack: React.FC<OutputBoxProps> = ({
  outputs,
  accentColor,
  delay
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6
      }}
    >
      {outputs.map((output, i) => {
        const outputSpring = spring({
          frame,
          fps,
          delay: delay + i * 3,
          config: { damping: 200 }
        });

        return (
          <div
            key={output.label}
            style={{
              background: `${accentColor}08`,
              border: `1px solid ${accentColor}40`,
              borderRadius: 6,
              padding: "8px 14px",
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: fonts.mono,
              fontSize: 10,
              color: accentColor,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              opacity: outputSpring,
              transform: `translateX(${interpolate(outputSpring, [0, 1], [10, 0])}px)`
            }}
          >
            <span>{output.icon}</span>
            {output.label}
          </div>
        );
      })}
    </div>
  );
};

type AnimatedArrowProps = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  progress: number;
  accentColor: string;
  curved?: boolean;
};

const AnimatedArrow: React.FC<AnimatedArrowProps> = ({
  startX,
  startY,
  endX,
  endY,
  progress,
  accentColor,
  curved = false
}) => {
  const midX = (startX + endX) / 2;
  const midY = curved ? Math.min(startY, endY) - 15 : (startY + endY) / 2;

  const pathD = curved
    ? `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`
    : `M ${startX} ${startY} L ${endX} ${endY}`;

  const evolution = evolvePath(progress, pathD);

  // Arrow head visibility
  const arrowOpacity = interpolate(progress, [0.8, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <g>
      {/* Background track */}
      <path
        d={pathD}
        fill="none"
        stroke={colors.border}
        strokeWidth={1.5}
        strokeDasharray="3 3"
        opacity={0.5}
      />
      {/* Animated line */}
      <path
        d={pathD}
        fill="none"
        stroke={accentColor}
        strokeWidth={2}
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
      />
      {/* Arrow head */}
      <polygon
        points={`${endX},${endY} ${endX - 8},${endY - 4} ${endX - 8},${endY + 4}`}
        fill={accentColor}
        opacity={arrowOpacity}
      />
    </g>
  );
};

export type ArchitectureDiagramProps = {
  accentColor: string;
  layout: LayoutTransform;
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  accentColor,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  // Arrow animations with staggered timing
  const arrow1Progress = spring({ frame, fps, delay: 12, config: { damping: 200 } });
  const arrow2Progress = spring({ frame, fps, delay: 20, config: { damping: 200 } });
  const arrow3Progress = spring({ frame, fps, delay: 28, config: { damping: 200 } });
  const arrow4Progress = spring({ frame, fps, delay: 36, config: { damping: 200 } });

  const dataSources = ["Usage", "Billing", "Support", "CRM"];
  const outputs = [
    { label: "CRM Fields", icon: "📊" },
    { label: "Slack Alerts", icon: "🔔" }
  ];

  return (
    <div
      style={{
        opacity: containerSpring * layout.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerSpring, [0, 1], [15, 0]), scale: 1, rotate: 0 },
          layout
        ),
        position: "relative",
        width: "100%",
        maxWidth: 700
      }}
    >
      {/* Architecture label */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 10,
          color: colors.mutedForeground,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          marginBottom: 16,
          opacity: containerSpring
        }}
      >
        Churn Prediction Architecture
      </div>

      {/* Main diagram container */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          position: "relative"
        }}
      >
        {/* Data Sources */}
        <DataSourcesStack
          sources={dataSources}
          accentColor={accentColor}
          delay={0}
        />

        {/* ETL Box */}
        <ArchBox
          label="ETL"
          sublabel="Transform"
          accentColor={accentColor}
          delay={8}
          width={80}
          height={60}
        />

        {/* Feature Store */}
        <ArchBox
          label="Feature"
          sublabel="Store"
          accentColor={accentColor}
          delay={16}
          width={90}
          height={60}
        />

        {/* ML Model - Accent */}
        <ArchBox
          label="ML Model"
          sublabel="Risk Score"
          isAccent={true}
          accentColor={accentColor}
          delay={24}
          width={100}
          height={70}
        />

        {/* Outputs */}
        <OutputsStack
          outputs={outputs}
          accentColor={accentColor}
          delay={32}
        />
      </div>

      {/* SVG overlay for animated arrows */}
      <svg
        style={{
          position: "absolute",
          top: 30,
          left: 0,
          width: "100%",
          height: 120,
          pointerEvents: "none",
          overflow: "visible"
        }}
      >
        {/* Arrow: Sources -> ETL */}
        <AnimatedArrow
          startX={85}
          startY={60}
          endX={130}
          endY={60}
          progress={arrow1Progress}
          accentColor={accentColor}
        />
        {/* Arrow: ETL -> Feature Store */}
        <AnimatedArrow
          startX={210}
          startY={60}
          endX={260}
          endY={60}
          progress={arrow2Progress}
          accentColor={accentColor}
        />
        {/* Arrow: Feature Store -> Model */}
        <AnimatedArrow
          startX={350}
          startY={60}
          endX={405}
          endY={60}
          progress={arrow3Progress}
          accentColor={accentColor}
        />
        {/* Arrow: Model -> Outputs */}
        <AnimatedArrow
          startX={505}
          startY={60}
          endX={560}
          endY={60}
          progress={arrow4Progress}
          accentColor={accentColor}
        />
      </svg>

      {/* Data flow indicators */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 24,
          marginTop: 20,
          opacity: interpolate(frame, [40, 55], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        {["Daily Refresh", "Real-time Scoring", "Automated Alerts"].map((step, i) => (
          <div
            key={step}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: fonts.mono,
              fontSize: 9,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.1em"
            }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: i === 1 ? accentColor : colors.mutedForeground,
                opacity: i === 1 ? 1 : 0.5
              }}
            />
            {step}
          </div>
        ))}
      </div>
    </div>
  );
};
