import React from "react";
import { makePolygon, makeRect } from "@remotion/shapes";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";

export const ToolTile: React.FC<{
  label: string;
  size?: number;
  cornerRadius?: number;
}> = ({ label, size = 80, cornerRadius = 12 }) => {
  const { path } = makeRect({
    width: size,
    height: size,
    cornerRadius
  });

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size
      }}
    >
      <svg width={size} height={size} style={{ position: "absolute", top: 0, left: 0 }}>
        <path d={path} fill={colors.surfaceElevated} stroke={colors.border} strokeWidth={1} />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 12,
            color: colors.mutedForeground,
            letterSpacing: "0.1em"
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

export const HexagonBadge: React.FC<{
  size?: number;
  color: string;
}> = ({ size = 24, color }) => {
  const { path } = makePolygon({
    points: 6,
    radius: size / 2
  });

  return (
    <svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}>
      <path d={path} fill={color} />
    </svg>
  );
};
