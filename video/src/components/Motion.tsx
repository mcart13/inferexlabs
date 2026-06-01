import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Trail } from "@remotion/motion-blur";
import { noise2D } from "@remotion/noise";
import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";

export const SceneCamera: React.FC<{
  intensity?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ intensity = 1, style, children }) => {
  const frame = useCurrentFrame();

  const driftX = noise2D("camera-drift-x", frame * 0.01, intensity) * 8 * intensity;
  const driftY = noise2D("camera-drift-y", frame * 0.008, intensity + 1) * 6 * intensity;
  const zoom = 1 + interpolate(frame, [0, 80], [0, 0.018 * intensity], {
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: makeTransform([translateX(driftX), translateY(driftY), scale(zoom)]),
        ...style
      }}
    >
      {children}
    </div>
  );
};

export const PulseRing: React.FC<{
  centerX: number;
  centerY: number;
  color: string;
  maxRadius?: number;
  startFrame?: number;
  duration?: number;
}> = ({ centerX, centerY, color, maxRadius = 140, startFrame = 0, duration = 70 }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  if (localFrame < 0) {
    return null;
  }
  const loopFrame = localFrame % duration;
  const progress = interpolate(loopFrame, [0, duration], [0, 1]);
  const radius = interpolate(progress, [0, 1], [20, maxRadius]);
  const opacity = interpolate(progress, [0, 1], [0.45, 0]);

  return (
    <svg style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <circle
        cx={centerX}
        cy={centerY}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={2}
        opacity={opacity}
      />
    </svg>
  );
};

export const SignalDot: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  startFrame?: number;
  duration?: number;
}> = ({ x1, y1, x2, y2, color, startFrame = 0, duration = 80 }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - startFrame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const x = interpolate(progress, [0, 1], [x1, x2]);
  const y = interpolate(progress, [0, 1], [y1, y2]);
  const opacity = interpolate(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <Trail layers={8} lagInFrames={0.2} trailOpacity={0.6}>
      <div
        style={{
          position: "absolute",
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: color,
          boxShadow: `0 0 12px ${color}aa`,
          transform: makeTransform([translateX(x - 4), translateY(y - 4)]),
          opacity
        }}
      />
    </Trail>
  );
};

export const ButtonShine: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame % 90, [0, 90], [-80, 180]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        borderRadius: 8
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -40,
          left: sweep,
          width: 60,
          height: 160,
          background: `linear-gradient(90deg, transparent, ${color}80, transparent)`,
          filter: "blur(6px)",
          transform: makeTransform([rotate(20)])
        }}
      />
    </div>
  );
};
