import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  random
} from "remotion";
import { noise2D, noise3D } from "@remotion/noise";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";
import { SceneCamera, PulseRing } from "../../components/Motion";

/**
 * GlitchingSpreadsheet - A dramatic corrupted spreadsheet visualization
 *
 * Creates a spreadsheet that visually BREAKS APART with:
 * - Cells fragmenting and floating away
 * - Numbers scrambling with RGB split glitch effects
 * - Scan lines and digital corruption artifacts
 * - Noise-based organic movement
 */

type CellData = {
  id: string;
  value: string;
  row: number;
  col: number;
  isNumeric: boolean;
};

const SPREADSHEET_DATA: CellData[] = [
  { id: "a1", value: "Customer", row: 0, col: 0, isNumeric: false },
  { id: "b1", value: "Risk", row: 0, col: 1, isNumeric: false },
  { id: "c1", value: "Health", row: 0, col: 2, isNumeric: false },
  { id: "d1", value: "Days", row: 0, col: 3, isNumeric: false },
  { id: "a2", value: "Acme Inc", row: 1, col: 0, isNumeric: false },
  { id: "b2", value: "72%", row: 1, col: 1, isNumeric: true },
  { id: "c2", value: "Medium", row: 1, col: 2, isNumeric: false },
  { id: "d2", value: "34", row: 1, col: 3, isNumeric: true },
  { id: "a3", value: "Beta Corp", row: 2, col: 0, isNumeric: false },
  { id: "b3", value: "45%", row: 2, col: 1, isNumeric: true },
  { id: "c3", value: "???", row: 2, col: 2, isNumeric: false },
  { id: "d3", value: "12", row: 2, col: 3, isNumeric: true },
  { id: "a4", value: "CloudSync", row: 3, col: 0, isNumeric: false },
  { id: "b4", value: "#ERR", row: 3, col: 1, isNumeric: true },
  { id: "c4", value: "Low?", row: 3, col: 2, isNumeric: false },
  { id: "d4", value: "---", row: 3, col: 3, isNumeric: true },
];

const CELL_WIDTH = 90;
const CELL_HEIGHT = 36;

type GlitchCellProps = {
  cell: CellData;
  glitchIntensity: number;
  fragmentProgress: number;
  frame: number;
};

const GlitchCell: React.FC<GlitchCellProps> = ({
  cell,
  glitchIntensity,
  fragmentProgress,
  frame
}) => {
  const baseX = cell.col * CELL_WIDTH;
  const baseY = cell.row * CELL_HEIGHT;

  // Noise-based drift for organic movement
  const noiseSeed = `cell-${cell.id}`;
  const driftX = noise2D(noiseSeed + "-x", frame * 0.03, cell.row) * 8 * glitchIntensity;
  const driftY = noise2D(noiseSeed + "-y", frame * 0.025, cell.col) * 6 * glitchIntensity;

  // Fragment animation - cells float away
  const fragmentAngle = random(`frag-angle-${cell.id}`) * Math.PI * 2;
  const fragmentDistance = interpolate(fragmentProgress, [0, 1], [0, 150 + random(`frag-dist-${cell.id}`) * 200]);
  const fragmentX = Math.cos(fragmentAngle) * fragmentDistance;
  const fragmentY = Math.sin(fragmentAngle) * fragmentDistance;
  const fragmentRotate = interpolate(fragmentProgress, [0, 1], [0, (random(`frag-rot-${cell.id}`) - 0.5) * 360]);
  const fragmentScale = interpolate(fragmentProgress, [0, 1], [1, 0.3]);
  const fragmentOpacity = interpolate(fragmentProgress, [0, 0.6, 1], [1, 0.8, 0]);

  // RGB split glitch effect
  const rgbSplitAmount = glitchIntensity * 3;
  const showRgbSplit = cell.isNumeric && glitchIntensity > 0.3;

  // Scramble numeric values
  const displayValue = cell.isNumeric && glitchIntensity > 0.2
    ? scrambleValue(cell.value, frame, cell.id)
    : cell.value;

  // Flicker effect
  const flicker = noise3D(`flicker-${cell.id}`, frame * 0.1, 0, 0) > 0.7 ? 0.3 : 0;

  // Cell border glitch
  const borderGlitch = glitchIntensity > 0.5 && random(`border-${cell.id}-${Math.floor(frame / 3)}`) > 0.7;

  return (
    <div
      style={{
        position: "absolute",
        left: baseX + driftX + fragmentX,
        top: baseY + driftY + fragmentY,
        width: CELL_WIDTH,
        height: CELL_HEIGHT,
        transform: `rotate(${fragmentRotate}deg) scale(${fragmentScale})`,
        opacity: fragmentOpacity - flicker,
        transformOrigin: "center"
      }}
    >
      {/* Cell background with corruption */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: cell.row === 0 ? colors.surfaceElevated : colors.surface,
          border: `1px solid ${borderGlitch ? colors.errorRed : colors.border}`,
          overflow: "hidden"
        }}
      >
        {/* Scan line artifact */}
        {glitchIntensity > 0.3 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: ((frame * 2 + cell.row * 10) % CELL_HEIGHT),
              height: 2,
              background: `linear-gradient(90deg, transparent, ${colors.errorRed}40, transparent)`,
              pointerEvents: "none"
            }}
          />
        )}
      </div>

      {/* RGB split layers for glitch effect */}
      {showRgbSplit && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: fonts.mono,
              fontSize: 11,
              color: "#ff000080",
              transform: `translateX(-${rgbSplitAmount}px)`,
              mixBlendMode: "screen"
            }}
          >
            {displayValue}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: fonts.mono,
              fontSize: 11,
              color: "#0000ff80",
              transform: `translateX(${rgbSplitAmount}px)`,
              mixBlendMode: "screen"
            }}
          >
            {displayValue}
          </div>
        </>
      )}

      {/* Main text */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fonts.mono,
          fontSize: 11,
          color: cell.row === 0 ? colors.cream : colors.mutedForeground,
          fontWeight: cell.row === 0 ? 500 : 400,
          letterSpacing: "0.02em"
        }}
      >
        {displayValue}
      </div>
    </div>
  );
};

function scrambleValue(value: string, frame: number, seed: string): string {
  const chars = value.split("");
  return chars
    .map((char, i) => {
      if (random(`scramble-${seed}-${i}-${Math.floor(frame / 2)}`) > 0.6) {
        const isDigit = /\d/.test(char);
        if (isDigit) {
          return String(Math.floor(random(`digit-${seed}-${i}-${frame}`) * 10));
        }
        return random(`char-${seed}-${i}-${frame}`) > 0.5 ? "#" : "?";
      }
      return char;
    })
    .join("");
}

type GlitchingSpreadsheetProps = {
  accentColor: string;
  localFrame: number;
};

export const GlitchingSpreadsheet: React.FC<GlitchingSpreadsheetProps> = ({
  accentColor,
  localFrame
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Phase 1: Spreadsheet appears (0-15 frames)
  const appearProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 150 }
  });

  // Phase 2: Glitch intensifies (15-50 frames)
  const glitchIntensity = interpolate(
    localFrame,
    [15, 35, 50],
    [0, 0.6, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Phase 3: Fragment explosion (50-90 frames)
  const fragmentProgress = interpolate(
    localFrame,
    [50, 90],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad)
    }
  );

  // Overall opacity including fade out
  const opacity = interpolate(appearProgress, [0, 1], [0, 1]) *
    interpolate(fragmentProgress, [0, 0.8, 1], [1, 1, 0]);

  // Calculate spreadsheet dimensions
  const cols = 4;
  const rows = 4;
  const spreadsheetWidth = cols * CELL_WIDTH;
  const spreadsheetHeight = rows * CELL_HEIGHT;

  // Danger glow that pulses with glitch intensity
  const dangerGlow = glitchIntensity > 0.5
    ? interpolate(Math.sin(frame * 0.2), [-1, 1], [0.2, 0.5])
    : 0;

  return (
    <div
      style={{
        position: "relative",
        width: spreadsheetWidth,
        height: spreadsheetHeight,
        opacity,
        transform: `scale(${interpolate(appearProgress, [0, 1], [0.9, 1])})`
      }}
    >
      {/* Danger glow behind spreadsheet */}
      <div
        style={{
          position: "absolute",
          inset: -20,
          background: `radial-gradient(ellipse at center, ${colors.errorRed}${Math.round(dangerGlow * 255).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
          filter: "blur(20px)",
          pointerEvents: "none"
        }}
      />

      {/* Spreadsheet cells */}
      {SPREADSHEET_DATA.map((cell) => (
        <GlitchCell
          key={cell.id}
          cell={cell}
          glitchIntensity={glitchIntensity}
          fragmentProgress={fragmentProgress}
          frame={frame}
        />
      ))}

      {/* Scan line overlay */}
      {glitchIntensity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(0,0,0,${glitchIntensity * 0.15}) 2px,
              rgba(0,0,0,${glitchIntensity * 0.15}) 4px
            )`,
            pointerEvents: "none"
          }}
        />
      )}

      {/* Static noise overlay */}
      {glitchIntensity > 0.4 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: glitchIntensity * 0.1,
            mixBlendMode: "overlay",
            pointerEvents: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' seed='${frame % 5}'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: "100px 100px"
          }}
        />
      )}
    </div>
  );
};
