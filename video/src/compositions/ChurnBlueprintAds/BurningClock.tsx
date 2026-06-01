import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import { noise2D } from "@remotion/noise";
import { makePie } from "@remotion/shapes";
import { colors } from "../../lib/colors";
import { fonts } from "../../lib/fonts";

/**
 * BurningClock - Time literally burns away
 *
 * Visual concept: A clock where the hours "burn" off one by one,
 * creating a visceral sense of waste. Each tick represents an hour
 * that's gone forever, with ember particles floating away.
 */

type EmberParticle = {
  id: number;
  startFrame: number;
  angle: number;
  speed: number;
  size: number;
  lifetime: number;
};

const Ember: React.FC<{
  particle: EmberParticle;
  centerX: number;
  centerY: number;
  startRadius: number;
}> = ({ particle, centerX, centerY, startRadius }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - particle.startFrame;

  if (localFrame < 0 || localFrame > particle.lifetime) return null;

  const progress = localFrame / particle.lifetime;

  // Particle flies outward with slight curve
  const radius = startRadius + progress * particle.speed * 100;
  const drift = noise2D(`ember-${particle.id}`, progress * 2, 0) * 30;

  const x = centerX + Math.cos(particle.angle) * radius + drift;
  const y = centerY + Math.sin(particle.angle) * radius - progress * 60; // Rise upward

  const opacity = interpolate(progress, [0, 0.2, 0.8, 1], [0, 1, 0.8, 0]);
  const scale = interpolate(progress, [0, 0.3, 1], [0.5, 1, 0.3]);

  // Color shifts from bright yellow to red to ash
  const hue = interpolate(progress, [0, 0.5, 1], [45, 15, 0]);
  const lightness = interpolate(progress, [0, 0.7, 1], [70, 50, 20]);

  return (
    <div
      style={{
        position: "absolute",
        left: x - particle.size / 2,
        top: y - particle.size / 2,
        width: particle.size * scale,
        height: particle.size * scale,
        borderRadius: "50%",
        backgroundColor: `hsl(${hue}, 100%, ${lightness}%)`,
        boxShadow: `0 0 ${particle.size}px hsl(${hue}, 100%, ${lightness}%)`,
        opacity
      }}
    />
  );
};

type BurningClockProps = {
  hoursWasted: number;
  maxHours: number;
  accentColor: string;
  localFrame: number;
};

export const BurningClock: React.FC<BurningClockProps> = ({
  hoursWasted,
  maxHours,
  accentColor,
  localFrame
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const SIZE = 240;
  const centerX = SIZE / 2;
  const centerY = SIZE / 2;
  const clockRadius = 90;

  // Entrance animation
  const entranceProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 80 }
  });

  // Clock face appears first
  const faceOpacity = interpolate(entranceProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp"
  });

  // Hour marks burn away progressively
  const burnProgress = interpolate(localFrame, [20, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad)
  });

  // Calculate which hour marks are burned
  const hoursBurned = Math.floor(burnProgress * hoursWasted);

  // Generate ember particles
  const embers: EmberParticle[] = [];
  for (let i = 0; i < hoursBurned; i++) {
    const burnFrame = 20 + (i / hoursWasted) * 50;
    for (let j = 0; j < 4; j++) {
      embers.push({
        id: i * 4 + j,
        startFrame: Math.round(burnFrame + j * 2),
        angle: -Math.PI / 2 + (i * Math.PI * 2) / 12 + random(`ember-angle-${i}-${j}`) * 0.5 - 0.25,
        speed: 0.5 + random(`ember-speed-${i}-${j}`) * 1,
        size: 3 + random(`ember-size-${i}-${j}`) * 4,
        lifetime: 30 + random(`ember-life-${i}-${j}`) * 20
      });
    }
  }

  // Dramatic glow pulse that intensifies with burn
  const glowIntensity = interpolate(burnProgress, [0, 0.5, 1], [0.2, 0.5, 0.8]);
  const glowPulse = Math.sin(frame * 0.15) * 0.15;

  // Clock shake as it burns
  const shakeX = burnProgress > 0.3 ? noise2D("shake-x", frame * 0.2, 0) * 3 * burnProgress : 0;
  const shakeY = burnProgress > 0.3 ? noise2D("shake-y", frame * 0.2, 1) * 2 * burnProgress : 0;

  // Create the burned pie shape showing wasted time
  const burnedAngle = (hoursWasted / maxHours) * burnProgress;
  const burnedPie = makePie({
    radius: clockRadius - 10,
    progress: burnedAngle,
    closePath: true,
    counterClockwise: false
  });

  return (
    <div
      style={{
        position: "relative",
        width: SIZE,
        height: SIZE,
        opacity: entranceProgress,
        transform: `scale(${interpolate(entranceProgress, [0, 1], [0.8, 1])}) translate(${shakeX}px, ${shakeY}px)`
      }}
    >
      {/* Danger glow behind clock */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          background: `radial-gradient(circle at center, ${colors.errorRed}${Math.round(
            (glowIntensity + glowPulse) * 180
          )
            .toString(16)
            .padStart(2, "0")} 0%, transparent 60%)`,
          filter: "blur(30px)",
          pointerEvents: "none"
        }}
      />

      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <defs>
          <filter id="clockGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="burnGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.errorRed} />
            <stop offset="50%" stopColor="#FF6B00" />
            <stop offset="100%" stopColor={accentColor} />
          </linearGradient>
          <filter id="fireGlow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Clock face outline */}
        <circle
          cx={centerX}
          cy={centerY}
          r={clockRadius}
          fill="none"
          stroke={colors.border}
          strokeWidth={2}
          opacity={faceOpacity}
        />

        {/* Burned time segment */}
        <g transform={`translate(${centerX}, ${centerY}) rotate(-90)`}>
          <path
            d={burnedPie.path}
            fill="url(#burnGradient)"
            opacity={burnProgress * 0.6}
            filter="url(#fireGlow)"
          />
        </g>

        {/* Hour marks - 24 for full day */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 24 - Math.PI / 2;
          const isBurned = i < hoursBurned;
          const isBurning = i === hoursBurned && burnProgress < 1;

          const innerRadius = clockRadius - 15;
          const outerRadius = clockRadius - 5;

          const x1 = centerX + Math.cos(angle) * innerRadius;
          const y1 = centerY + Math.sin(angle) * innerRadius;
          const x2 = centerX + Math.cos(angle) * outerRadius;
          const y2 = centerY + Math.sin(angle) * outerRadius;

          // Burning tick animation
          const tickFlicker = isBurning ? Math.sin(frame * 0.8 + i) * 0.3 + 0.7 : 1;

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isBurned ? colors.errorRed : isBurning ? "#FF6B00" : colors.mutedForeground}
              strokeWidth={i % 6 === 0 ? 3 : 1.5}
              strokeLinecap="round"
              opacity={isBurned ? 0.3 : faceOpacity * tickFlicker}
              filter={isBurning ? "url(#fireGlow)" : undefined}
            />
          );
        })}

        {/* Center dot - charred */}
        <circle
          cx={centerX}
          cy={centerY}
          r={6}
          fill={burnProgress > 0.5 ? colors.errorRed : colors.mutedForeground}
          opacity={faceOpacity}
        />

        {/* Burning edge effect */}
        {burnProgress > 0 && (
          <circle
            cx={centerX}
            cy={centerY}
            r={clockRadius - 10}
            fill="none"
            stroke="url(#burnGradient)"
            strokeWidth={3}
            strokeDasharray={`${burnedAngle * clockRadius * 2 * Math.PI} ${(1 - burnedAngle) * clockRadius * 2 * Math.PI}`}
            strokeDashoffset={(clockRadius * Math.PI) / 2}
            filter="url(#fireGlow)"
            opacity={0.8}
          />
        )}
      </svg>

      {/* Ember particles */}
      {embers.map((ember) => (
        <Ember
          key={ember.id}
          particle={ember}
          centerX={centerX}
          centerY={centerY}
          startRadius={clockRadius - 10}
        />
      ))}

      {/* "WASTED" label that appears after burn */}
      {burnProgress > 0.7 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: fonts.mono,
            fontSize: 14,
            color: colors.errorRed,
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            textShadow: `0 0 12px ${colors.errorRed}`,
            opacity: interpolate(burnProgress, [0.7, 1], [0, 1])
          }}
        >
          Wasted
        </div>
      )}
    </div>
  );
};
