import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  random
} from "remotion";
import { Trail } from "@remotion/motion-blur";
import { noise2D } from "@remotion/noise";
import { z } from "zod";
import { colors } from "../../../lib/colors";

// Schema for Remotion Studio controls
export const particleSystemSchema = z.object({
  startFrame: z.number().default(0).describe("Frame when explosion starts"),
  centerX: z.number().default(540).describe("Center X position"),
  centerY: z.number().default(540).describe("Center Y position"),
  accentColor: z.string().default("#FFBF00").describe("Accent color for sparks"),
  x: z.number().default(0).describe("Center X offset in px"),
  y: z.number().default(0).describe("Center Y offset in px"),
  scale: z.number().default(1).describe("Scale multiplier"),
  opacity: z.number().default(1).describe("Opacity (0-1)"),
  particleCount: z.number().default(40).describe("Number of particles"),
  explosionForce: z.number().default(1).describe("Explosion force multiplier")
});

export type Particle = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  delay: number;
  type: "shard" | "dust" | "spark";
};

export type ParticleSystemProps = {
  startFrame: number;
  centerX: number;
  centerY: number;
  accentColor: string;
  particles?: Particle[];
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  particleCount?: number;
  explosionForce?: number;
};

/**
 * Generate particles for an explosion effect
 */
export const generateExplosionParticles = (
  count: number,
  accentColor: string,
  seed: string = "explosion"
): Particle[] => {
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    // Random angle for radial explosion
    const angle = random(`${seed}-angle-${i}`) * Math.PI * 2;
    const force = 0.3 + random(`${seed}-force-${i}`) * 0.7;

    // Particle type distribution
    const typeRoll = random(`${seed}-type-${i}`);
    let type: "shard" | "dust" | "spark";
    if (typeRoll < 0.3) {
      type = "shard";
    } else if (typeRoll < 0.7) {
      type = "dust";
    } else {
      type = "spark";
    }

    // Color variation
    const colorRoll = random(`${seed}-color-${i}`);
    let color: string;
    if (colorRoll < 0.4) {
      color = colors.mutedForeground;
    } else if (colorRoll < 0.7) {
      color = colors.border;
    } else {
      color = accentColor;
    }

    particles.push({
      id: i,
      x: 0,
      y: 0,
      vx: Math.cos(angle) * force * (8 + random(`${seed}-vx-${i}`) * 12),
      vy: Math.sin(angle) * force * (8 + random(`${seed}-vy-${i}`) * 12) - 3, // Slight upward bias
      size: type === "shard" ? 12 + random(`${seed}-size-${i}`) * 20 :
            type === "dust" ? 4 + random(`${seed}-size-${i}`) * 8 :
            2 + random(`${seed}-size-${i}`) * 4,
      rotation: random(`${seed}-rot-${i}`) * 360,
      rotationSpeed: (random(`${seed}-rotspeed-${i}`) - 0.5) * 20,
      color,
      delay: random(`${seed}-delay-${i}`) * 5,
      type
    });
  }

  return particles;
};

/**
 * ParticleSystem - Reusable particle debris component
 *
 * Features:
 * - Physics-based particle motion with gravity
 * - Spring-based animations for natural feel
 * - Multiple particle types: shards, dust, sparks
 * - Motion blur on fast-moving particles
 * - Organic noise-based turbulence
 */
export const ParticleSystem: React.FC<ParticleSystemProps> = ({
  startFrame,
  centerX,
  centerY,
  accentColor,
  particles: providedParticles,
  x = 0,
  y = 0,
  scale: layoutScale = 1,
  opacity: layoutOpacity = 1,
  particleCount = 40,
  explosionForce = 1
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Generate or use provided particles
  const particles = providedParticles ?? generateExplosionParticles(particleCount, accentColor);

  // Gravity and drag constants
  const GRAVITY = 0.4;
  const DRAG = 0.98;
  const TURBULENCE = 0.5;

  return (
    <div
      style={{
        position: "absolute",
        left: centerX + x,
        top: centerY + y,
        transform: `scale(${layoutScale})`,
        opacity: layoutOpacity,
        pointerEvents: "none"
      }}
    >
      {particles.map((particle) => {
        const particleLocalFrame = localFrame - particle.delay;
        if (particleLocalFrame < 0) return null;

        // Physics simulation
        const t = particleLocalFrame / fps;

        // Position with velocity, gravity, and drag
        let px = particle.vx * explosionForce * t * Math.pow(DRAG, particleLocalFrame);
        let py = particle.vy * explosionForce * t * Math.pow(DRAG, particleLocalFrame) + 0.5 * GRAVITY * t * t * 60;

        // Add organic turbulence using noise
        const turbX = noise2D(`turb-x-${particle.id}`, particleLocalFrame * 0.05, particle.id) * TURBULENCE * 20;
        const turbY = noise2D(`turb-y-${particle.id}`, particle.id, particleLocalFrame * 0.05) * TURBULENCE * 15;
        px += turbX;
        py += turbY;

        // Rotation over time
        const rotation = particle.rotation + particle.rotationSpeed * particleLocalFrame;

        // Fade out over time
        const fadeStart = 30;
        const fadeEnd = 80;
        const particleOpacity = interpolate(
          particleLocalFrame,
          [fadeStart, fadeEnd],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        // Scale down slightly over time
        const scaleProgress = interpolate(
          particleLocalFrame,
          [0, 60],
          [1, 0.6],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        // Render based on particle type
        if (particle.type === "shard") {
          return (
            <Trail key={particle.id} layers={6} lagInFrames={0.15} trailOpacity={0.4}>
              <div
                style={{
                  position: "absolute",
                  left: px,
                  top: py,
                  width: particle.size,
                  height: particle.size * 0.6,
                  background: particle.color,
                  opacity: particleOpacity,
                  transform: `rotate(${rotation}deg) scale(${scaleProgress})`,
                  boxShadow: `0 0 8px ${particle.color}60`
                }}
              />
            </Trail>
          );
        }

        if (particle.type === "dust") {
          return (
            <div
              key={particle.id}
              style={{
                position: "absolute",
                left: px,
                top: py,
                width: particle.size,
                height: particle.size,
                borderRadius: "50%",
                background: particle.color,
                opacity: particleOpacity * 0.7,
                transform: `scale(${scaleProgress})`,
                filter: "blur(1px)"
              }}
            />
          );
        }

        // Spark type
        return (
          <Trail key={particle.id} layers={10} lagInFrames={0.2} trailOpacity={0.6}>
            <div
              style={{
                position: "absolute",
                left: px,
                top: py,
                width: particle.size,
                height: particle.size,
                borderRadius: "50%",
                background: accentColor,
                opacity: particleOpacity,
                transform: `scale(${scaleProgress})`,
                boxShadow: `0 0 ${particle.size * 2}px ${accentColor}`
              }}
            />
          </Trail>
        );
      })}
    </div>
  );
};

/**
 * Generate particles for debris floating away (slower, calmer)
 */
export const generateDebrisParticles = (
  count: number,
  accentColor: string,
  seed: string = "debris"
): Particle[] => {
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const angle = random(`${seed}-angle-${i}`) * Math.PI * 2;
    const force = 0.2 + random(`${seed}-force-${i}`) * 0.4;

    particles.push({
      id: i,
      x: (random(`${seed}-startx-${i}`) - 0.5) * 100,
      y: (random(`${seed}-starty-${i}`) - 0.5) * 60,
      vx: Math.cos(angle) * force * 3,
      vy: Math.sin(angle) * force * 2 - 1.5, // Float upward
      size: 6 + random(`${seed}-size-${i}`) * 12,
      rotation: random(`${seed}-rot-${i}`) * 360,
      rotationSpeed: (random(`${seed}-rotspeed-${i}`) - 0.5) * 8,
      color: random(`${seed}-color-${i}`) < 0.5 ? colors.mutedForeground : colors.border,
      delay: random(`${seed}-delay-${i}`) * 10,
      type: "shard"
    });
  }

  return particles;
};
