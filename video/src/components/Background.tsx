import React, { useMemo } from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { noise2D, noise3D } from "@remotion/noise";
import { makeTransform, translateX, translateY, rotate } from "@remotion/animation-utils";
import { colors } from "../lib/colors";

export const GradientBackground: React.FC<{
  backgroundColor: string;
  primaryColor: string;
}> = ({ backgroundColor, primaryColor }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `linear-gradient(135deg, ${primaryColor}10 0%, ${backgroundColor} 55%, ${primaryColor}08 100%)`
    }}
  />
);

// Animated grid background
export const GridBackground: React.FC<{ opacity?: number; animate?: boolean }> = ({
  opacity = 0.15,
  animate = true
}) => {
  const frame = useCurrentFrame();
  const gridOpacity = animate ? opacity + Math.sin(frame * 0.02) * 0.05 : opacity;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(${colors.border}40 1px, transparent 1px),
          linear-gradient(90deg, ${colors.border}40 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        opacity: gridOpacity
      }}
    />
  );
};

// Subtle noise texture overlay using @remotion/noise
export const NoiseOverlay: React.FC<{ opacity?: number; seed?: string }> = ({
  opacity = 0.03,
  seed = "noise-overlay"
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Generate noise particles using noise2D for organic movement
  const noiseParticles = useMemo(() => {
    const particles: { x: number; y: number; size: number }[] = [];
    const gridSize = 20;

    for (let x = 0; x < width; x += gridSize) {
      for (let y = 0; y < height; y += gridSize) {
        // Use noise2D for position variation
        const noiseVal = noise2D(seed, x * 0.01, y * 0.01);
        if (noiseVal > 0.3) {
          particles.push({
            x,
            y,
            size: 1 + noiseVal * 2
          });
        }
      }
    }
    return particles;
  }, [width, height, seed]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        mixBlendMode: "overlay",
        pointerEvents: "none"
      }}
    >
      <svg width={width} height={height}>
        {noiseParticles.map((p, i) => {
          // Animate each particle using noise3D with frame as third dimension
          const animatedOpacity =
            0.3 + noise3D(`${seed}-anim`, p.x * 0.01, p.y * 0.01, frame * 0.02) * 0.7;
          return (
            <rect
              key={i}
              x={p.x}
              y={p.y}
              width={p.size}
              height={p.size}
              fill={colors.foreground}
              opacity={animatedOpacity > 0 ? animatedOpacity : 0}
            />
          );
        })}
      </svg>
    </div>
  );
};

// Vignette effect
export const Vignette: React.FC<{ intensity?: number }> = ({ intensity = 0.4 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,${intensity}) 100%)`,
      pointerEvents: "none"
    }}
  />
);

// Cinematic scanline overlay for premium look
export const ScanlineOverlay: React.FC<{ opacity?: number; speed?: number }> = ({
  opacity = 0.03,
  speed = 0.5
}) => {
  const frame = useCurrentFrame();

  // Subtle animated scanlines moving down
  const offset = (frame * speed) % 4;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0,0,0,${opacity}) 2px,
          rgba(0,0,0,${opacity}) 4px
        )`,
        backgroundPosition: `0 ${offset}px`,
        pointerEvents: "none",
        mixBlendMode: "multiply"
      }}
    />
  );
};

// Film grain effect for organic texture
export const FilmGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.04 }) => {
  const frame = useCurrentFrame();

  // Create a unique seed per frame for grain variation
  const grainSeed = frame % 10;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        mixBlendMode: "overlay",
        pointerEvents: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' seed='${grainSeed}'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")`,
        backgroundSize: "200px 200px"
      }}
    />
  );
};

// Floating particles with noise-based organic movement
export const FloatingParticles: React.FC<{
  count?: number;
  color?: string;
  seed?: string;
}> = ({ count = 20, color = colors.mutedForeground, seed = "particles" }) => {
  const frame = useCurrentFrame();

  const particles = Array.from({ length: count }, (_, i) => {
    const baseX = random(`${seed}-x-${i}`) * 100;
    const baseY = random(`${seed}-y-${i}`) * 100;
    const size = 2 + random(`${seed}-size-${i}`) * 3;
    const speed = 0.2 + random(`${seed}-speed-${i}`) * 0.3;
    const baseOpacity = 0.1 + random(`${seed}-opacity-${i}`) * 0.2;
    const delay = random(`${seed}-delay-${i}`) * 200;

    // Use noise2D for organic wobble instead of simple sin
    const noiseX = noise2D(`${seed}-wobble`, i * 0.5, (frame + delay) * 0.008) * 20;
    const noiseY = noise2D(`${seed}-wobble-y`, i * 0.5, (frame + delay) * 0.01) * 10;

    const yOffset = ((frame + delay) * speed) % 120;

    // Use noise3D for opacity variation
    const opacityNoise = noise3D(`${seed}-opacity`, i * 0.3, baseX * 0.01, frame * 0.015);
    const animatedOpacity = baseOpacity + opacityNoise * 0.1;

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: `${baseX}%`,
          top: `${baseY - yOffset}%`,
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: color,
          opacity: animatedOpacity > 0 ? animatedOpacity : 0,
          transform: makeTransform([translateX(noiseX), translateY(noiseY)]),
          filter: size > 3 ? "blur(1px)" : "none"
        }}
      />
    );
  });

  return <AbsoluteFill style={{ overflow: "hidden" }}>{particles}</AbsoluteFill>;
};

export const LightSweep: React.FC<{
  color: string;
  opacity?: number;
  startFrame?: number;
  duration?: number;
  angle?: number;
}> = ({ color, opacity = 0.14, startFrame = 0, duration = 60, angle = -18 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const progress = interpolate(frame - startFrame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const sweepX = interpolate(progress, [0, 1], [-width, width]);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: width * 1.4,
          height: height * 0.22,
          background: `linear-gradient(90deg, transparent, ${color}90, transparent)`,
          opacity,
          filter: "blur(10px)",
          transform: makeTransform([translateX(sweepX), translateY(height * 0.18), rotate(angle)])
        }}
      />
    </div>
  );
};
