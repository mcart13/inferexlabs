import React from "react";
import { evolvePath } from "@remotion/paths";
import { measureText } from "@remotion/layout-utils";

export const AnimatedUnderline: React.FC<{
  width: number;
  color: string;
  progress: number;
}> = ({ width, color, progress }) => {
  const linePath = `M 0 2 L ${width} 2`;
  const { strokeDasharray, strokeDashoffset } = evolvePath(progress, linePath);

  return (
    <svg
      width={width}
      height={4}
      style={{
        position: "absolute",
        bottom: -4,
        left: 0
      }}
    >
      <path
        d={linePath}
        stroke={color}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
};

export const HighlightedText: React.FC<{
  text: string;
  emphasis: string;
  emphasisColor: string;
  baseStyle: React.CSSProperties;
  showUnderline?: boolean;
  underlineProgress?: number;
}> = ({
  text,
  emphasis,
  emphasisColor,
  baseStyle,
  showUnderline = false,
  underlineProgress = 1
}) => {
  if (!emphasis) {
    return <span style={baseStyle}>{text}</span>;
  }

  const fontSizeValue =
    typeof baseStyle.fontSize === "number"
      ? baseStyle.fontSize
      : Number.parseFloat(String(baseStyle.fontSize ?? 0)) || 0;
  const emphasisWidth =
    emphasis && fontSizeValue
      ? measureText({
          text: emphasis,
          fontFamily: String(baseStyle.fontFamily ?? "sans-serif"),
          fontWeight: baseStyle.fontWeight as string | number | undefined,
          fontSize: fontSizeValue,
          letterSpacing: baseStyle.letterSpacing as string | undefined,
          validateFontIsLoaded: false
        }).width
      : 0;

  const parts = text.split(new RegExp(`(${emphasis})`, "gi"));

  return (
    <span style={baseStyle}>
      {parts.map((part, i) =>
        part.toLowerCase() === emphasis.toLowerCase() ? (
          <span
            key={i}
            style={{
              color: emphasisColor,
              textShadow: `0 0 30px ${emphasisColor}40`,
              position: "relative",
              display: "inline-block"
            }}
          >
            {part}
            {showUnderline && (
              <AnimatedUnderline
                width={emphasisWidth}
                color={emphasisColor}
                progress={underlineProgress}
              />
            )}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};
