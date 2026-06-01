import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import { evolvePath } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import {
  makeTransform,
  translateX,
  translateY,
  scale as scaleTransform,
  rotate as rotateTransform
} from "@remotion/animation-utils";
import { z } from "zod";
import { colors } from "../../../lib/colors";
import { fonts } from "../../../lib/fonts";
import { SceneCamera } from "../../../components/Motion";
import { ParticleSystem, generateExplosionParticles } from "./ParticleSystem";

// Schema for Remotion Studio controls
export const destructionTransitionSchema = z.object({
  accentColor: z.string().default("#FFBF00").describe("Accent color"),
  solutionText: z
    .string()
    .default("Automate churn risk scoring from real signals")
    .describe("Solution text after destruction"),
  x: z.number().default(0).describe("X offset in px"),
  y: z.number().default(0).describe("Y offset in px"),
  scale: z.number().default(1).describe("Scale multiplier"),
  rotate: z.number().default(0).describe("Rotation in degrees"),
  opacity: z.number().default(1).describe("Opacity (0-1)"),
  cardWidth: z.number().default(280).describe("Card width"),
  cardHeight: z.number().default(80).describe("Card height"),
  crackDelay: z.number().default(15).describe("Frames before cracks appear"),
  explodeDelay: z.number().default(35).describe("Frames before explosion")
});

export type DestructionTransitionProps = {
  accentColor: string;
  solutionText: string;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  cardWidth?: number;
  cardHeight?: number;
  crackDelay?: number;
  explodeDelay?: number;
};

/**
 * Glass shard fragment for shatter effect
 */
type GlassShard = {
  id: number;
  points: string;
  centerX: number;
  centerY: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  delay: number;
};

/**
 * Generate glass shards for shatter effect
 */
const generateGlassShards = (
  width: number,
  height: number,
  count: number,
  seed: string
): GlassShard[] => {
  const shards: GlassShard[] = [];
  const centerX = width / 2;
  const centerY = height / 2;

  for (let i = 0; i < count; i++) {
    // Random position for shard center
    const shardX = random(`${seed}-x-${i}`) * width;
    const shardY = random(`${seed}-y-${i}`) * height;

    // Generate irregular polygon points
    const numPoints = 3 + Math.floor(random(`${seed}-points-${i}`) * 3);
    const pointsArray: string[] = [];

    for (let j = 0; j < numPoints; j++) {
      const angle = (j / numPoints) * Math.PI * 2;
      const radius = 8 + random(`${seed}-r-${i}-${j}`) * 20;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      pointsArray.push(`${px},${py}`);
    }

    // Velocity direction from center outward
    const angleFromCenter = Math.atan2(shardY - centerY, shardX - centerX);
    const force = 0.5 + random(`${seed}-force-${i}`) * 1;

    shards.push({
      id: i,
      points: pointsArray.join(" "),
      centerX: shardX,
      centerY: shardY,
      vx: Math.cos(angleFromCenter) * force * 15,
      vy: Math.sin(angleFromCenter) * force * 12 - 3,
      rotation: random(`${seed}-rot-${i}`) * 360,
      rotationSpeed: (random(`${seed}-rotspeed-${i}`) - 0.5) * 30,
      delay: random(`${seed}-delay-${i}`) * 3
    });
  }

  return shards;
};

/**
 * Animated branching crack lines with realistic propagation
 */
const AdvancedCrackLines: React.FC<{
  progress: number;
  width: number;
  height: number;
}> = ({ progress, width, height }) => {
  const cx = width / 2;
  const cy = height / 2;

  // Primary radial cracks from center
  const primaryCracks = [
    { angle: -0.3, length: 0.95, branches: 2 },
    { angle: 0.8, length: 0.9, branches: 3 },
    { angle: 2.2, length: 0.85, branches: 2 },
    { angle: 3.5, length: 0.92, branches: 2 },
    { angle: 4.7, length: 0.88, branches: 3 },
    { angle: 5.8, length: 0.9, branches: 2 }
  ];

  const allPaths: React.ReactNode[] = [];

  primaryCracks.forEach((crack, crackIndex) => {
    const dx = Math.cos(crack.angle);
    const dy = Math.sin(crack.angle);
    const endX = cx + dx * (Math.max(width, height) * 0.6) * crack.length;
    const endY = cy + dy * (Math.max(width, height) * 0.6) * crack.length;

    // Staggered crack animation
    const crackProgress = interpolate(
      progress,
      [crackIndex * 0.08, 0.4 + crackIndex * 0.08],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    // Main crack path with slight curve
    const midX =
      cx + dx * (Math.max(width, height) * 0.3) + (random(`crack-mid-${crackIndex}`) - 0.5) * 10;
    const midY =
      cy + dy * (Math.max(width, height) * 0.3) + (random(`crack-mid-y-${crackIndex}`) - 0.5) * 10;
    const mainPath = `M ${cx} ${cy} Q ${midX} ${midY} ${endX} ${endY}`;
    const mainEvolution = evolvePath(crackProgress, mainPath);

    allPaths.push(
      <path
        key={`main-${crackIndex}`}
        d={mainPath}
        fill="none"
        stroke={colors.errorRed}
        strokeWidth={2.5}
        strokeDasharray={mainEvolution.strokeDasharray}
        strokeDashoffset={mainEvolution.strokeDashoffset}
        style={{
          filter: crackProgress > 0.3 ? `drop-shadow(0 0 6px ${colors.errorRed})` : "none"
        }}
      />
    );

    // Secondary branch cracks
    for (let b = 0; b < crack.branches; b++) {
      const branchStart = 0.3 + random(`branch-start-${crackIndex}-${b}`) * 0.4;
      const branchX = cx + dx * (Math.max(width, height) * 0.6) * crack.length * branchStart;
      const branchY = cy + dy * (Math.max(width, height) * 0.6) * crack.length * branchStart;

      const branchAngle = crack.angle + (random(`branch-angle-${crackIndex}-${b}`) - 0.5) * 1.2;
      const branchLength = 20 + random(`branch-len-${crackIndex}-${b}`) * 30;
      const branchEndX = branchX + Math.cos(branchAngle) * branchLength;
      const branchEndY = branchY + Math.sin(branchAngle) * branchLength;

      const branchProgress = interpolate(
        progress,
        [0.3 + crackIndex * 0.05 + b * 0.03, 0.6 + crackIndex * 0.05 + b * 0.03],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );

      const branchPath = `M ${branchX} ${branchY} L ${branchEndX} ${branchEndY}`;
      const branchEvolution = evolvePath(branchProgress, branchPath);

      allPaths.push(
        <path
          key={`branch-${crackIndex}-${b}`}
          d={branchPath}
          fill="none"
          stroke={colors.errorRed}
          strokeWidth={1.5}
          strokeDasharray={branchEvolution.strokeDasharray}
          strokeDashoffset={branchEvolution.strokeDashoffset}
          opacity={0.8}
        />
      );
    }
  });

  // Concentric impact rings
  const ringRadii = [15, 30, 50];
  ringRadii.forEach((radius, i) => {
    const ringProgress = interpolate(progress, [i * 0.1, 0.4 + i * 0.1], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });

    allPaths.push(
      <circle
        key={`ring-${i}`}
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={colors.errorRed}
        strokeWidth={1}
        opacity={ringProgress * 0.5 * (1 - i * 0.2)}
        strokeDasharray="3 5"
      />
    );
  });

  return (
    <svg
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width,
        height,
        pointerEvents: "none"
      }}
    >
      {allPaths}
    </svg>
  );
};

/**
 * Glass shatter animation overlay
 */
const GlassShatterEffect: React.FC<{
  shards: GlassShard[];
  startFrame: number;
  width: number;
  height: number;
}> = ({ shards, startFrame, width, height }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  const GRAVITY = 0.5;
  const DRAG = 0.97;

  return (
    <svg
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width,
        height,
        pointerEvents: "none",
        overflow: "visible"
      }}
    >
      {shards.map((shard) => {
        const shardFrame = localFrame - shard.delay;
        if (shardFrame < 0) return null;

        const t = shardFrame / fps;

        // Physics simulation
        const px = shard.centerX + shard.vx * t * Math.pow(DRAG, shardFrame) * 60;
        const py =
          shard.centerY +
          shard.vy * t * Math.pow(DRAG, shardFrame) * 60 +
          0.5 * GRAVITY * t * t * 900;
        const rotation = shard.rotation + shard.rotationSpeed * shardFrame;

        // Fade out
        const opacity = interpolate(shardFrame, [0, 10, 40, 60], [0, 1, 0.8, 0], {
          extrapolateRight: "clamp"
        });

        return (
          <g
            key={shard.id}
            transform={`translate(${px}, ${py}) rotate(${rotation})`}
            opacity={opacity}
          >
            <polygon
              points={shard.points}
              fill={colors.surfaceElevated}
              stroke={colors.border}
              strokeWidth={1}
              style={{
                filter: `drop-shadow(0 2px 4px rgba(0,0,0,0.5))`
              }}
            />
            {/* Glass reflection highlight */}
            <polygon points={shard.points} fill="url(#glassGradient)" opacity={0.3} />
          </g>
        );
      })}
      <defs>
        <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
 * Chromatic aberration effect for destruction moment
 */
const DestructionChromaticAberration: React.FC<{
  intensity: number;
  children: React.ReactNode;
}> = ({ intensity, children }) => {
  if (intensity < 0.05) return <>{children}</>;

  const offset = intensity * 6;

  return (
    <div style={{ position: "relative" }}>
      {/* Red channel */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${-offset}px, ${offset * 0.5}px)`,
          opacity: intensity * 0.6,
          mixBlendMode: "screen",
          filter: "url(#destructionRedChannel)"
        }}
      >
        {children}
      </div>

      {/* Cyan channel */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${offset}px, ${-offset * 0.5}px)`,
          opacity: intensity * 0.6,
          mixBlendMode: "screen",
          filter: "url(#destructionCyanChannel)"
        }}
      >
        {children}
      </div>

      {/* Main content */}
      <div style={{ position: "relative" }}>{children}</div>

      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <filter id="destructionRedChannel">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
          </filter>
          <filter id="destructionCyanChannel">
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

/**
 * Flash/whiteout effect at destruction peak
 */
const DestructionFlash: React.FC<{
  startFrame: number;
  duration: number;
}> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > duration) return null;

  const flashOpacity = interpolate(localFrame, [0, 2, duration], [0, 0.9, 0], {
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(circle at center, white ${flashOpacity * 30}%, ${colors.errorRed}40 60%, transparent 80%)`,
        opacity: flashOpacity,
        pointerEvents: "none",
        mixBlendMode: "screen"
      }}
    />
  );
};

/**
 * Dust cloud effect after explosion
 */
const DustCloud: React.FC<{
  startFrame: number;
  centerX: number;
  centerY: number;
}> = ({ startFrame, centerX, centerY }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > 60) return null;

  const dustParticles = [];
  const numDust = 20;

  for (let i = 0; i < numDust; i++) {
    const angle = random(`dust-angle-${i}`) * Math.PI * 2;
    const speed = 1 + random(`dust-speed-${i}`) * 2;
    const size = 30 + random(`dust-size-${i}`) * 50;

    const x = centerX + Math.cos(angle) * speed * localFrame * 2;
    const y = centerY + Math.sin(angle) * speed * localFrame * 1.5;

    const opacity = interpolate(localFrame, [0, 10, 40, 60], [0, 0.3, 0.15, 0], {
      extrapolateRight: "clamp"
    });

    const dustScale = interpolate(localFrame, [0, 30, 60], [0.5, 1.5, 2], {
      extrapolateRight: "clamp"
    });

    dustParticles.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.mutedForeground}40 0%, transparent 70%)`,
          opacity,
          transform: `scale(${dustScale})`,
          filter: "blur(8px)"
        }}
      />
    );
  }

  return <>{dustParticles}</>;
};

/**
 * Solution text with materialization effect
 */
const MaterializingText: React.FC<{
  text: string;
  progress: number;
  accentColor: string;
}> = ({ text, progress, accentColor }) => {
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 8,
        maxWidth: 600
      }}
    >
      {words.map((word, i) => {
        const wordDelay = i * 0.08;
        const wordProgress = interpolate(progress, [wordDelay, wordDelay + 0.3], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });

        const glitchOffset =
          wordProgress < 0.5 ? (random(`word-glitch-${i}`) - 0.5) * 10 * (1 - wordProgress * 2) : 0;

        const scanlineVisible = wordProgress > 0 && wordProgress < 0.7;

        return (
          <span
            key={i}
            style={{
              fontFamily: fonts.sans,
              fontSize: 32,
              fontWeight: 300,
              color: colors.mutedForeground,
              opacity: wordProgress,
              transform: `translateX(${glitchOffset}px) translateY(${(1 - wordProgress) * 20}px)`,
              display: "inline-block",
              position: "relative"
            }}
          >
            {word}
            {/* Scanline reveal effect */}
            {scanlineVisible && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: `${wordProgress * 100}%`,
                  height: 2,
                  background: accentColor,
                  opacity: 0.8,
                  boxShadow: `0 0 10px ${accentColor}`
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Spreadsheet card that gets destroyed
 */
const SpreadsheetCard: React.FC<{
  opacity: number;
  cardScale: number;
  shake: { x: number; y: number; rotation: number };
  width: number;
  height: number;
  showCracks: boolean;
  crackProgress: number;
  distortionIntensity: number;
}> = ({
  opacity,
  cardScale,
  shake,
  width,
  height,
  showCracks,
  crackProgress,
  distortionIntensity
}) => {
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        background: colors.surfaceElevated,
        border: `2px solid ${colors.border}`,
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: makeTransform([
          translateX(shake.x),
          translateY(shake.y),
          scaleTransform(cardScale),
          rotateTransform(shake.rotation)
        ]),
        boxShadow: showCracks
          ? `0 0 40px ${colors.errorRed}50, inset 0 0 20px ${colors.errorRed}20`
          : `0 4px 20px rgba(0, 0, 0, 0.3)`,
        filter: distortionIntensity > 0 ? `blur(${distortionIntensity * 2}px)` : "none"
      }}
    >
      {/* Grid lines for spreadsheet look */}
      <div
        style={{
          position: "absolute",
          inset: 8,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: 1,
          opacity: 0.3
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            style={{
              background: colors.border,
              borderRadius: 2
            }}
          />
        ))}
      </div>

      {/* Label */}
      <span
        style={{
          fontFamily: fonts.mono,
          fontSize: 20,
          fontWeight: 500,
          color: showCracks ? colors.errorRed : colors.mutedForeground,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          zIndex: 1,
          textShadow: showCracks ? `0 0 10px ${colors.errorRed}60` : "none"
        }}
      >
        Spreadsheet
      </span>

      {/* Crack overlay */}
      {showCracks && <AdvancedCrackLines progress={crackProgress} width={width} height={height} />}

      {/* Warning glow at edges */}
      {showCracks && (
        <div
          style={{
            position: "absolute",
            inset: -4,
            borderRadius: 12,
            border: `2px solid ${colors.errorRed}`,
            opacity: crackProgress * 0.6,
            boxShadow: `0 0 20px ${colors.errorRed}60`,
            pointerEvents: "none"
          }}
        />
      )}
    </div>
  );
};

/**
 * DestructionTransition - Card cracking and exploding into particles
 *
 * ENHANCED Features:
 * - Advanced branching crack patterns with SVG path animation
 * - Glass shatter effect with realistic fragment physics
 * - Chromatic aberration during destruction
 * - Screen flash/whiteout at explosion peak
 * - Dust cloud particles with blur
 * - Solution text with "materialization" scanline effect
 * - More dramatic camera shake
 * - Impact rings and secondary debris
 */
export const DestructionTransition: React.FC<DestructionTransitionProps> = ({
  accentColor,
  solutionText,
  x = 0,
  y = 0,
  scale: layoutScale = 1,
  rotate: layoutRotate = 0,
  opacity: layoutOpacity = 1,
  cardWidth = 280,
  cardHeight = 80,
  crackDelay = 15,
  explodeDelay = 35
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Phase timings
  const cardVisible = frame < explodeDelay + 8;
  const showCracks = frame >= crackDelay && frame < explodeDelay + 8;
  const crackProgress = interpolate(frame, [crackDelay, explodeDelay], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const showExplosion = frame >= explodeDelay;

  // Card entrance
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 }
  });

  // Enhanced shake with multiple frequencies and rotation
  const shakeIntensity = interpolate(crackProgress, [0, 0.5, 1], [0, 5, 15]);
  const shakeX = showCracks
    ? noise2D("card-shake-x", frame * 0.4, 0) * shakeIntensity +
      noise2D("card-shake-x-fast", frame * 1.2, 0) * shakeIntensity * 0.3
    : 0;
  const shakeY = showCracks
    ? noise2D("card-shake-y", 0, frame * 0.4) * shakeIntensity * 0.8 +
      noise2D("card-shake-y-fast", 0, frame * 1.2) * shakeIntensity * 0.2
    : 0;
  const shakeRotation = showCracks
    ? noise2D("card-shake-rot", frame * 0.3, 0) * shakeIntensity * 0.3
    : 0;

  // Card fade out during explosion
  const cardOpacity = interpolate(frame, [explodeDelay, explodeDelay + 5], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Card scale pulse before explosion - more dramatic
  const cardScale = showCracks
    ? 1 + Math.sin(frame * 0.5) * 0.03 * crackProgress + crackProgress * 0.05
    : interpolate(entranceProgress, [0, 1], [0.9, 1]);

  // Chromatic aberration intensity
  const chromaIntensity = interpolate(
    frame,
    [explodeDelay - 10, explodeDelay, explodeDelay + 10],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Distortion blur at explosion
  const distortionIntensity = interpolate(
    frame,
    [explodeDelay - 3, explodeDelay, explodeDelay + 3],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Solution text fade in after explosion
  const textDelay = explodeDelay + 30;
  const textProgress = interpolate(frame - textDelay, [0, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Generate explosion particles
  const explosionParticles = React.useMemo(
    () => generateExplosionParticles(70, accentColor, "card-explosion"),
    [accentColor]
  );

  // Generate glass shards
  const glassShards = React.useMemo(
    () => generateGlassShards(cardWidth, cardHeight, 25, "glass-shatter"),
    [cardWidth, cardHeight]
  );

  return (
    <SceneCamera intensity={showCracks ? 1.2 : 0.3}>
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          transform: makeTransform([
            translateX(x),
            translateY(y),
            scaleTransform(layoutScale),
            rotateTransform(layoutRotate)
          ]),
          opacity: layoutOpacity
        }}
      >
        {/* Destruction flash */}
        <DestructionFlash startFrame={explodeDelay} duration={12} />

        {/* Spreadsheet card with chromatic aberration */}
        {cardVisible && (
          <DestructionChromaticAberration intensity={chromaIntensity}>
            <SpreadsheetCard
              opacity={cardOpacity * entranceProgress}
              cardScale={cardScale}
              shake={{ x: shakeX, y: shakeY, rotation: shakeRotation }}
              width={cardWidth}
              height={cardHeight}
              showCracks={showCracks}
              crackProgress={crackProgress}
              distortionIntensity={distortionIntensity}
            />
          </DestructionChromaticAberration>
        )}

        {/* Glass shatter effect */}
        {showExplosion && (
          <GlassShatterEffect
            shards={glassShards}
            startFrame={explodeDelay}
            width={cardWidth}
            height={cardHeight}
          />
        )}

        {/* Particle explosion */}
        {showExplosion && (
          <ParticleSystem
            startFrame={explodeDelay}
            centerX={width / 2}
            centerY={height / 2}
            accentColor={accentColor}
            particles={explosionParticles}
            explosionForce={1.5}
          />
        )}

        {/* Dust cloud */}
        {showExplosion && (
          <DustCloud startFrame={explodeDelay + 5} centerX={width / 2} centerY={height / 2} />
        )}

        {/* Solution text - appears after debris clears with materialization effect */}
        <div
          style={{
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: textProgress > 0 ? 1 : 0
          }}
        >
          <MaterializingText
            text={solutionText}
            progress={textProgress}
            accentColor={accentColor}
          />

          {/* Accent underline with glow */}
          <div
            style={{
              width: interpolate(textProgress, [0.5, 1], [0, 240], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              }),
              height: 2,
              background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
              boxShadow: `0 0 20px ${accentColor}60`,
              opacity: interpolate(textProgress, [0.5, 0.8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              })
            }}
          />
        </div>
      </div>
    </SceneCamera>
  );
};
