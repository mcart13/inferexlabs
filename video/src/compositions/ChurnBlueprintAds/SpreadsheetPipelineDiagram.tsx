import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { buildLayoutTransform, type LayoutTransform } from "../../components/Layout";

/**
 * Pipeline box labels for the spreadsheet variant diagram.
 * Shows: Daily features -> Risk score -> CRM fields -> Slack/Email alerts
 */
const PIPELINE_BOXES = [
  { line1: "Daily", line2: "features" },
  { line1: "Risk", line2: "score" },
  { line1: "CRM", line2: "fields" },
  { line1: "Slack/Email", line2: "alerts" }
];

export type SpreadsheetPipelineDiagramProps = {
  accentColor: string;
  layout: LayoutTransform;
};

/**
 * Enhanced labeled pipeline diagram for the "spreadsheet" variant.
 * Features:
 * - Staggered box entrance animations with spring physics
 * - Animated arrow drawing effects between boxes
 * - Glow effects on boxes as they animate in
 * - Proper labeled boxes matching the ad copy
 */
export const SpreadsheetPipelineDiagram: React.FC<SpreadsheetPipelineDiagramProps> = ({
  accentColor,
  layout
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const BOX_WIDTH = 110;
  const BOX_HEIGHT = 70;
  const BOX_GAP = 36;
  const ARROW_LENGTH = BOX_GAP - 8;
  const TOTAL_WIDTH = 4 * BOX_WIDTH + 3 * BOX_GAP;

  // Container entrance animation
  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 200 }
  });

  // Stagger box entrances (frames between each box appearing)
  const boxDelays = [0, 10, 20, 30];

  // Arrow draw-in timing (starts after boxes are visible)
  const arrowStartFrame = 35;
  const arrowDrawDuration = 12;

  return (
    <div
      style={{
        opacity: containerSpring * layout.opacity,
        transform: buildLayoutTransform(
          { x: 0, y: interpolate(containerSpring, [0, 1], [15, 0]), scale: 1, rotate: 0 },
          layout
        ),
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}
    >
      <svg
        width={TOTAL_WIDTH + 30}
        height={BOX_HEIGHT + 50}
        viewBox={`-15 -10 ${TOTAL_WIDTH + 30} ${BOX_HEIGHT + 50}`}
      >
        <defs>
          <marker
            id="arrowhead-pipeline"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M 0 0 L 8 4 L 0 8 z" fill={accentColor} />
          </marker>
          {/* Glow filter for boxes */}
          <filter id="pipelineBoxGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Subtle drop shadow */}
          <filter id="boxShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={accentColor} floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Boxes with two-line labels */}
        {PIPELINE_BOXES.map((box, i) => {
          const boxX = i * (BOX_WIDTH + BOX_GAP);

          // Spring animation for each box with staggered delay
          const boxProgress = spring({
            frame: frame - boxDelays[i],
            fps,
            config: { damping: 18, stiffness: 180 }
          });

          const boxScale = interpolate(boxProgress, [0, 1], [0.85, 1]);
          const boxOpacity = interpolate(boxProgress, [0, 1], [0, 1]);
          const boxY = interpolate(boxProgress, [0, 1], [12, 0]);

          // Highlight the "Risk score" box (index 1) with accent color
          const isAccentBox = i === 1;
          const boxFill = isAccentBox ? `${accentColor}15` : colors.surfaceElevated;
          const boxStroke = isAccentBox ? accentColor : `${accentColor}50`;
          const labelColor = isAccentBox ? accentColor : colors.cream;

          return (
            <g
              key={i}
              style={{
                transform: `translate(${boxX}px, ${boxY}px) scale(${boxScale})`,
                transformOrigin: `${boxX + BOX_WIDTH / 2}px ${BOX_HEIGHT / 2}px`,
                opacity: boxOpacity
              }}
            >
              {/* Box background */}
              <rect
                x={boxX}
                y={0}
                width={BOX_WIDTH}
                height={BOX_HEIGHT}
                rx={8}
                fill={boxFill}
                stroke={boxStroke}
                strokeWidth={isAccentBox ? 2 : 1.5}
                filter={boxProgress > 0.7 ? "url(#pipelineBoxGlow)" : "url(#boxShadow)"}
              />
              {/* Box label - line 1 */}
              <text
                x={boxX + BOX_WIDTH / 2}
                y={BOX_HEIGHT / 2 - 8}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={labelColor}
                fontFamily={fonts.mono}
                fontSize={12}
                fontWeight={isAccentBox ? 600 : 500}
              >
                {box.line1}
              </text>
              {/* Box label - line 2 */}
              <text
                x={boxX + BOX_WIDTH / 2}
                y={BOX_HEIGHT / 2 + 10}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={labelColor}
                fontFamily={fonts.mono}
                fontSize={12}
                fontWeight={isAccentBox ? 600 : 500}
              >
                {box.line2}
              </text>
            </g>
          );
        })}

        {/* Animated arrows between boxes with drawing effect */}
        {[0, 1, 2].map((i) => {
          const arrowStartX = (i + 1) * BOX_WIDTH + i * BOX_GAP + 3;
          const arrowEndX = arrowStartX + ARROW_LENGTH - 6;
          const arrowY = BOX_HEIGHT / 2;

          // Calculate arrow draw progress with stagger
          const arrowProgress = interpolate(
            frame,
            [arrowStartFrame + i * 8, arrowStartFrame + i * 8 + arrowDrawDuration],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          // Stroke dash animation for drawing effect
          const strokeLength = ARROW_LENGTH;
          const dashOffset = strokeLength * (1 - arrowProgress);

          // Arrow head appears when line is mostly drawn
          const showArrowHead = arrowProgress > 0.6;

          return (
            <g key={`arrow-${i}`} style={{ opacity: arrowProgress }}>
              {/* Background track (subtle dashed line) */}
              <line
                x1={arrowStartX}
                y1={arrowY}
                x2={arrowEndX}
                y2={arrowY}
                stroke={colors.border}
                strokeWidth={1}
                strokeDasharray="3 3"
                opacity={0.4}
              />
              {/* Animated arrow line */}
              <line
                x1={arrowStartX}
                y1={arrowY}
                x2={arrowEndX}
                y2={arrowY}
                stroke={accentColor}
                strokeWidth={2}
                strokeDasharray={strokeLength}
                strokeDashoffset={dashOffset}
                markerEnd={showArrowHead ? "url(#arrowhead-pipeline)" : undefined}
              />
            </g>
          );
        })}
      </svg>

      {/* Flow indicator labels below */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 20,
          marginTop: 16,
          opacity: interpolate(frame, [50, 65], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        {["Ingest", "Score", "Sync", "Alert"].map((step, i) => (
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
              letterSpacing: "0.12em",
              opacity: interpolate(frame, [55 + i * 4, 65 + i * 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              })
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
