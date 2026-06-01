import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { makeTransform, rotate } from "@remotion/animation-utils";
import { colors } from "../lib/colors";

export const ManualWorkIcon: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const handRotation = interpolate(frame, [0, 90], [0, 120], {
    extrapolateRight: "clamp"
  });
  const pulse = 0.6 + Math.sin(frame * 0.12) * 0.2;

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        alignItems: "center",
        opacity: 0.7
      }}
    >
      <svg width={42} height={42} viewBox="0 0 42 42">
        <circle cx="21" cy="21" r="18" stroke={colors.border} strokeWidth={2} fill="none" />
        <circle cx="21" cy="21" r="2.5" fill={accentColor} opacity={pulse} />
        <line
          x1="21"
          y1="21"
          x2="21"
          y2="9"
          stroke={accentColor}
          strokeWidth={2}
          strokeLinecap="round"
          style={{ transformOrigin: "21px 21px", transform: `rotate(${handRotation}deg)` }}
        />
        <line
          x1="21"
          y1="21"
          x2="30"
          y2="24"
          stroke={colors.mutedForeground}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 60,
              height: 6,
              borderRadius: 3,
              border: `1px solid ${colors.border}`,
              background: i === 1 ? `${accentColor}40` : "transparent",
              transform: makeTransform([rotate(i === 1 ? -2 : 0)])
            }}
          />
        ))}
      </div>
    </div>
  );
};
