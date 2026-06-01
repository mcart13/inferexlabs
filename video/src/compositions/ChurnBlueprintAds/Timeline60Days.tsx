import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { Trail } from "@remotion/motion-blur";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { PulseRing } from "../../components/Motion";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

type TimelineNodeProps = {
  label: string;
  sublabel?: string;
  isActive?: boolean;
  accentColor: string;
  delay: number;
  showPulse?: boolean;
};

const TimelineNode: React.FC<TimelineNodeProps> = ({
  label,
  sublabel,
  isActive = false,
  accentColor,
  delay,
  showPulse = false
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodeSpring = spring({
    frame,
    fps,
    delay,
    config: { damping: 200 }
  });

  const pulseOpacity = showPulse
    ? 0.3 + Math.sin(frame * 0.15) * 0.2
    : 0;

  const nodeColor = isActive ? accentColor : colors.mutedForeground;
  const bgColor = isActive ? `${accentColor}15` : "transparent";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        opacity: nodeSpring,
        transform: `translateY(${interpolate(nodeSpring, [0, 1], [20, 0])}px)`
      }}
    >
      {/* Pulse ring for active node */}
      {showPulse && (
        <div
          style={{
            position: "absolute",
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: `2px solid ${accentColor}`,
            opacity: pulseOpacity,
            transform: `scale(${1 + Math.sin(frame * 0.1) * 0.15})`
          }}
        />
      )}
      {/* Node circle */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: bgColor,
          border: `2px solid ${nodeColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: isActive ? `0 0 20px ${accentColor}40` : "none"
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: nodeColor
          }}
        />
      </div>
      {/* Label */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 14,
          fontWeight: 500,
          color: nodeColor,
          textTransform: "uppercase",
          letterSpacing: "0.1em"
        }}
      >
        {label}
      </div>
      {sublabel && (
        <div
          style={{
            fontFamily: fonts.sans,
            fontSize: 12,
            color: colors.mutedForeground,
            marginTop: -4
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
};

type AnimatedConnectorProps = {
  progress: number;
  accentColor: string;
  width: number;
};

const AnimatedConnector: React.FC<AnimatedConnectorProps> = ({
  progress,
  accentColor,
  width
}) => {
  // Curved path for the connector
  const pathD = `M 0 20 Q ${width / 2} 5 ${width} 20`;
  const evolution = evolvePath(progress, pathD);

  return (
    <svg
      width={width}
      height={40}
      style={{ overflow: "visible" }}
    >
      {/* Background track */}
      <path
        d={pathD}
        fill="none"
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray="4 4"
      />
      {/* Animated foreground */}
      <path
        d={pathD}
        fill="none"
        stroke={accentColor}
        strokeWidth={2}
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
      />
    </svg>
  );
};

type PredictionWindowProps = {
  accentColor: string;
  delay: number;
};

const PredictionWindow: React.FC<PredictionWindowProps> = ({
  accentColor,
  delay
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowSpring = spring({
    frame,
    fps,
    delay: delay + 15,
    config: { damping: 200 }
  });

  const fillProgress = spring({
    frame,
    fps,
    delay: delay + 25,
    config: { damping: 15, stiffness: 80 }
  });

  return (
    <div
      style={{
        position: "absolute",
        top: -50,
        left: "50%",
        transform: `translateX(-50%) translateY(${interpolate(windowSpring, [0, 1], [-10, 0])}px)`,
        opacity: windowSpring
      }}
    >
      {/* Bracket lines */}
      <svg width={240} height={30} style={{ position: "absolute", top: 35 }}>
        <path
          d="M 20 0 L 20 15 L 220 15 L 220 0"
          fill="none"
          stroke={accentColor}
          strokeWidth={2}
          opacity={0.6}
        />
      </svg>
      {/* Label */}
      <div
        style={{
          background: `${accentColor}15`,
          border: `1px solid ${accentColor}60`,
          padding: "6px 14px",
          fontFamily: fonts.mono,
          fontSize: 11,
          color: accentColor,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          whiteSpace: "nowrap"
        }}
      >
        60-Day Prediction Window
      </div>
      {/* Progress bar */}
      <div
        style={{
          marginTop: 8,
          height: 4,
          background: colors.border,
          borderRadius: 2,
          overflow: "hidden"
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${fillProgress * 100}%`,
            background: accentColor,
            borderRadius: 2
          }}
        />
      </div>
    </div>
  );
};

export type Timeline60DaysProps = {
  accentColor: string;
  layout: LayoutTransform;
};

export const Timeline60Days: React.FC<Timeline60DaysProps> = ({
  accentColor,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered connector animations
  const connector1Progress = spring({
    frame,
    fps,
    delay: 8,
    config: { damping: 200 }
  });

  const connector2Progress = spring({
    frame,
    fps,
    delay: 16,
    config: { damping: 200 }
  });

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  return (
    <div
      style={{
        opacity: containerSpring * layout.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerSpring, [0, 1], [15, 0]), scale: 1, rotate: 0 },
          layout
        ),
        position: "relative"
      }}
    >
      {/* Prediction window indicator */}
      <PredictionWindow accentColor={accentColor} delay={20} />

      {/* Timeline container */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          marginTop: 60
        }}
      >
        <TimelineNode
          label="Today"
          sublabel="Signals detected"
          isActive={true}
          accentColor={accentColor}
          delay={0}
          showPulse={true}
        />

        <AnimatedConnector
          progress={connector1Progress}
          accentColor={accentColor}
          width={100}
        />

        <TimelineNode
          label="60 Days"
          sublabel="Risk predicted"
          isActive={true}
          accentColor={accentColor}
          delay={10}
        />

        <AnimatedConnector
          progress={connector2Progress}
          accentColor={accentColor}
          width={100}
        />

        <TimelineNode
          label="Renewal"
          sublabel="Churn prevented"
          isActive={false}
          accentColor={accentColor}
          delay={18}
        />
      </div>

      {/* Signal indicators */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          marginTop: 24,
          opacity: interpolate(frame, [25, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }}
      >
        {["Usage", "Billing", "Support"].map((signal, i) => (
          <div
            key={signal}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: fonts.mono,
              fontSize: 10,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              opacity: interpolate(frame, [30 + i * 5, 40 + i * 5], [0, 1], {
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
                background: accentColor,
                opacity: 0.7
              }}
            />
            {signal}
          </div>
        ))}
      </div>
    </div>
  );
};
