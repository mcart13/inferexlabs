import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  random
} from "remotion";
import { colors } from "./lib/colors";
import { fonts } from "./lib/fonts";
import { springConfigs } from "./lib/animations";
import { LinkedInAdProps } from "./schemas/linkedInAd";

// Frame timing for 30fps, 15 second video (450 frames)
const TIMING = {
  counterStart: 0,
  counterEnd: 90,
  pauseStart: 90,
  pauseEnd: 150,
  transitionStart: 150,
  transitionEnd: 160, // Snappy transition (10 frames = 0.33s)
  closingStart: 285, // Relief holds until here (3 seconds of visibility)
  closingEnd: 450
};

// Shared spring config for consistent entrances
const ENTRANCE_SPRING = { damping: 200, stiffness: 100 };

// ============ FLOATING PARTICLES ============
const FloatingParticles: React.FC<{ count?: number; color?: string; seed?: string }> = ({
  count = 30,
  color = colors.amber,
  seed = "particles"
}) => {
  const frame = useCurrentFrame();

  const particles = Array.from({ length: count }, (_, i) => {
    const x = random(`${seed}-x-${i}`) * 100;
    const y = random(`${seed}-y-${i}`) * 100;
    const size = 2 + random(`${seed}-size-${i}`) * 4;
    const speed = 0.3 + random(`${seed}-speed-${i}`) * 0.5;
    const opacity = 0.1 + random(`${seed}-opacity-${i}`) * 0.3;
    const delay = random(`${seed}-delay-${i}`) * 200;

    const yOffset = ((frame + delay) * speed) % 120;
    const xWobble = Math.sin((frame + delay) * 0.02 + i) * 20;

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: `${x}%`,
          top: `${y - yOffset}%`,
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: color,
          opacity,
          transform: `translateX(${xWobble}px)`,
          filter: `blur(${size > 4 ? 1 : 0}px)`
        }}
      />
    );
  });

  return <AbsoluteFill style={{ overflow: "hidden" }}>{particles}</AbsoluteFill>;
};

// ============ SCAN LINES OVERLAY ============
const ScanLines: React.FC<{ opacity?: number }> = ({ opacity = 0.03 }) => (
  <AbsoluteFill
    style={{
      background: `repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(0, 0, 0, ${opacity}) 2px,
        rgba(0, 0, 0, ${opacity}) 4px
      )`,
      pointerEvents: "none"
    }}
  />
);

// ============ VIGNETTE ============
const Vignette: React.FC<{ intensity?: number }> = ({ intensity = 0.4 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${intensity}) 100%)`,
      pointerEvents: "none"
    }}
  />
);

// ============ COUNTER SCENE ============
type CounterSceneProps = {
  topLabel: string;
  maxValue: number;
  unit: string;
  bottomLabel: string;
  dangerColor: string;
  accentColor: string;
  numberFontSize: number;
  unitFontSize: number;
  labelFontSize: number;
  plusFontSize: number;
  plusColor: string;
  plusSlideDistance: number;
  plusOffsetX: number;
  plusOffsetY: number;
  plusStartY: number;
  dustOffsetX: number;
  dustOffsetY: number;
  dustDelayFrames: number;
  verticalGap: number;
};

const CounterScene: React.FC<CounterSceneProps> = ({
  topLabel,
  maxValue,
  unit,
  bottomLabel,
  dangerColor,
  accentColor,
  numberFontSize,
  unitFontSize,
  labelFontSize,
  plusFontSize,
  plusColor,
  plusSlideDistance,
  plusOffsetX,
  plusOffsetY,
  plusStartY,
  dustOffsetX,
  dustOffsetY,
  dustDelayFrames,
  verticalGap
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Spring entrance - slide up from below
  const entranceProgress = spring({
    frame,
    fps,
    config: ENTRANCE_SPRING
  });

  const entranceY = interpolate(entranceProgress, [0, 1], [80, 0], {
    extrapolateRight: "clamp"
  });

  const entranceOpacity = interpolate(entranceProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  // Subtle scale growth over duration (0.95 to 1.0)
  const scaleGrowth = interpolate(frame, [0, durationInFrames], [0.95, 1.0], {
    extrapolateRight: "clamp"
  });

  // 3D perspective - rotateY animates from 5 to -5 degrees
  const rotateY = interpolate(frame, [0, durationInFrames], [5, -5], {
    extrapolateRight: "clamp"
  });

  // Counter animation with dramatic slowdown
  const counterDuration = 70;
  const counterProgress = Math.min(1, frame / counterDuration);
  const easedProgress = 1 - Math.pow(1 - counterProgress, 4);
  const counterValue = Math.round(easedProgress * maxValue);

  const isAtMax = counterValue === maxValue;
  const isClimbing = counterValue > maxValue / 2 && !isAtMax;

  // Anxiety color shift - cream → warning amber → alarm red
  const anxietyProgress = Math.min(1, counterValue / maxValue);
  const numberColor = interpolate(anxietyProgress, [0, 0.5, 0.8, 1], [0, 0, 0.3, 1]);

  const getNumberColor = () => {
    if (isAtMax) return dangerColor;
    if (numberColor > 0) {
      return `hsl(${interpolate(numberColor, [0, 1], [45, 10])}, 100%, ${interpolate(numberColor, [0, 1], [90, 55])}%)`;
    }
    return colors.cream;
  };

  // Screen shake when climbing high
  const shakeIntensity = isClimbing ? Math.sin(frame * 2) * (counterValue - 10) * 0.3 : 0;
  const shakeX = isClimbing ? Math.sin(frame * 3.7) * shakeIntensity : 0;
  const shakeY = isClimbing ? Math.cos(frame * 4.1) * shakeIntensity * 0.5 : 0;

  // Scale pop and hold at max
  const popProgress = spring({
    frame: frame - counterDuration,
    fps,
    config: { damping: 10, stiffness: 300 }
  });
  const scalePop = isAtMax ? 1 + popProgress * 0.15 - popProgress * 0.1 : 1;

  // Pulsing glow when at max
  const pulsePhase = Math.sin(frame * 0.2);
  const glowIntensity = isAtMax
    ? interpolate(pulsePhase, [-1, 1], [0.4, 0.8])
    : anxietyProgress * 0.3;

  // Warning ring that expands
  const ringProgress = spring({
    frame: frame - counterDuration + 5,
    fps,
    config: { damping: 20, stiffness: 100 }
  });

  // Staggered text entrances - number first, then label 3 frames later (~100ms)
  const numberEntranceProgress = spring({
    frame,
    fps,
    config: ENTRANCE_SPRING
  });

  const labelEntranceProgress = spring({
    frame: frame - 3, // 100ms stagger at 30fps
    fps,
    config: ENTRANCE_SPRING
  });

  const numberY = interpolate(numberEntranceProgress, [0, 1], [60, 0], {
    extrapolateRight: "clamp"
  });

  const labelY = interpolate(labelEntranceProgress, [0, 1], [40, 0], {
    extrapolateRight: "clamp"
  });

  const labelOpacity = interpolate(labelEntranceProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  // Top label - appears after number (additional stagger)
  const topLabelProgress = spring({
    frame: frame - 5,
    fps,
    config: ENTRANCE_SPRING
  });

  // Plus sign SLAM animation - triggers when counter hits max
  const plusSlamFrame = counterDuration; // Frame when counter hits max
  const plusSlamProgress = spring({
    frame: frame - plusSlamFrame,
    fps,
    config: { damping: 40, stiffness: 300 } // Hard slam, NO bounce (high damping)
  });

  // Plus sign Y position - starts at plusStartY (configurable), slams down to 0
  const plusY = isAtMax
    ? interpolate(plusSlamProgress, [0, 1], [plusStartY, 0], { extrapolateRight: "clamp" })
    : plusStartY;

  // Gap animation - number slides left, unit slides right to make room for plus
  const gapProgress = spring({
    frame: frame - plusSlamFrame,
    fps,
    config: { damping: 35, stiffness: 200 } // Smooth slide apart
  });
  const numberSlideX = isAtMax
    ? interpolate(gapProgress, [0, 1], [0, -plusSlideDistance], { extrapolateRight: "clamp" })
    : 0;
  const unitSlideX = isAtMax
    ? interpolate(gapProgress, [0, 1], [0, plusSlideDistance], { extrapolateRight: "clamp" })
    : 0;

  // Plus sign scale - slight squash on impact, no bounce back
  const plusScale = isAtMax
    ? interpolate(plusSlamProgress, [0, 0.8, 1], [1.3, 0.95, 1], {
        extrapolateRight: "clamp"
      })
    : 1;

  // Dust cloud - expands and fades on impact (with configurable delay)
  const dustCloudProgress = spring({
    frame: frame - plusSlamFrame - dustDelayFrames,
    fps,
    config: { damping: 20, stiffness: 60 }
  });

  const dustCloudScale = interpolate(dustCloudProgress, [0, 1], [0.2, 2.5], {
    extrapolateRight: "clamp"
  });
  const dustCloudOpacity = interpolate(dustCloudProgress, [0, 0.2, 0.6, 1], [0, 0.7, 0.4, 0], {
    extrapolateRight: "clamp"
  });

  // Dust colors - earth tones
  const dustColors = ["#D4C4A8", "#C4B393", "#A89880", "#8B7355", "#E8DCC8"];

  // Small dust particles that float outward and settle
  const dustParticles = Array.from({ length: 35 }, (_, i) => {
    const angle = (i / 35) * Math.PI * 2; // Full circle spread
    const distance = 30 + random(`dust-dist-${i}`) * 100;
    const size = 3 + random(`dust-size-${i}`) * 8;
    const delay = random(`dust-delay-${i}`) * 5;
    const colorIndex = Math.floor(random(`dust-color-${i}`) * dustColors.length);
    const blur = 1 + random(`dust-blur-${i}`) * 3;

    const dustProgress = spring({
      frame: frame - plusSlamFrame - dustDelayFrames - delay,
      fps,
      config: { damping: 12, stiffness: 50 }
    });

    const dustX = Math.cos(angle) * distance * dustProgress;
    const dustY = Math.sin(angle) * distance * dustProgress + dustProgress * dustProgress * 60;
    const dustOpacity = interpolate(dustProgress, [0, 0.1, 0.5, 1], [0, 0.8, 0.5, 0], {
      extrapolateRight: "clamp"
    });
    const dustScale = interpolate(dustProgress, [0, 0.15, 1], [0.5, 1.3, 0.3], {
      extrapolateRight: "clamp"
    });

    return {
      x: dustX,
      y: dustY,
      opacity: dustOpacity,
      scale: dustScale,
      size,
      color: dustColors[colorIndex],
      blur
    };
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
        transform: `translate(${shakeX}px, ${shakeY}px)`
      }}
    >
      {/* Animated grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(${colors.border} 1px, transparent 1px),
            linear-gradient(90deg, ${colors.border} 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.2 + anxietyProgress * 0.15
        }}
      />

      {/* Floating particles */}
      <FloatingParticles
        count={20 + Math.floor(anxietyProgress * 30)}
        color={isAtMax ? dangerColor : accentColor}
        seed="counter"
      />

      {/* Warning ring pulse */}
      {isAtMax && (
        <div
          style={{
            position: "absolute",
            width: interpolate(ringProgress, [0, 1], [200, 600]),
            height: interpolate(ringProgress, [0, 1], [200, 600]),
            borderRadius: "50%",
            border: `3px solid ${dangerColor}50`,
            opacity: interpolate(ringProgress, [0, 0.5, 1], [0, 0.8, 0]),
            transform: "translate(-50%, -50%)",
            left: "50%",
            top: "50%"
          }}
        />
      )}

      {/* Central glow */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${isAtMax ? dangerColor : accentColor}${Math.round(
            glowIntensity * 40
          )
            .toString(16)
            .padStart(2, "0")} 0%, transparent 70%)`,
          opacity: glowIntensity
        }}
      />

      {/* 3D Perspective Container */}
      <div
        style={{
          perspective: 1000,
          perspectiveOrigin: "center center"
        }}
      >
        {/* Main counter with 3D transforms */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: verticalGap,
            opacity: entranceOpacity,
            transform: `
              translateY(${entranceY + numberY}px)
              rotateX(15deg)
              rotateY(${rotateY}deg)
              scale(${scaleGrowth * scalePop})
            `,
            transformStyle: "preserve-3d"
          }}
        >
          {/* Top label */}
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: labelFontSize,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              opacity: interpolate(topLabelProgress, [0, 1], [0, 0.8]),
              transform: `translateY(${interpolate(topLabelProgress, [0, 1], [-20, 0])}px)`,
              textAlign: "center"
            }}
          >
            {topLabel}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 0, // No gap - spacing created by slide animation only
              position: "relative"
            }}
          >
            {/* Number slides left when plus lands */}
            <span
              style={{
                fontFamily: fonts.serif,
                fontSize: numberFontSize,
                fontWeight: 400,
                color: getNumberColor(),
                fontVariantNumeric: "tabular-nums",
                textShadow: isAtMax
                  ? `0 0 80px ${dangerColor}60, 0 0 160px ${dangerColor}30`
                  : anxietyProgress > 0.5
                    ? `0 0 40px ${accentColor}40`
                    : "none",
                lineHeight: 1,
                transform: `translateX(${numberSlideX}px)`
              }}
            >
              {counterValue}
            </span>

            {/* Plus sign that SLAMS in - absolutely positioned so it doesn't affect flex layout */}
            {isAtMax && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: 0,
                  transform: `translateX(calc(-50% + ${plusOffsetX}px))`,
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "center",
                  pointerEvents: "none"
                }}
              >
                <span
                  style={{
                    fontFamily: fonts.serif,
                    fontSize: plusFontSize,
                    fontWeight: 400,
                    color: plusColor,
                    lineHeight: 1,
                    transform: `translateY(${plusY + plusOffsetY}px) scale(${plusScale})`,
                    textShadow: `0 0 60px ${plusColor}80, 0 0 120px ${plusColor}40`
                  }}
                >
                  +
                </span>

                {/* Dust cloud - central poof */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    bottom: -40,
                    width: 150,
                    height: 80,
                    transform: `translate(calc(-50% + ${dustOffsetX}px), ${dustOffsetY}px) scale(${dustCloudScale})`,
                    background:
                      "radial-gradient(ellipse at center, #D4C4A880 0%, #A8988040 40%, transparent 70%)",
                    opacity: dustCloudOpacity,
                    filter: "blur(8px)",
                    borderRadius: "50%"
                  }}
                />

                {/* Dust particles */}
                {dustParticles.map((dust, i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: "50%",
                      bottom: 0,
                      width: dust.size,
                      height: dust.size,
                      borderRadius: "50%",
                      backgroundColor: dust.color,
                      opacity: dust.opacity,
                      transform: `translate(${dust.x + dustOffsetX}px, ${dust.y + dustOffsetY}px) scale(${dust.scale})`,
                      filter: `blur(${dust.blur}px)`
                    }}
                  />
                ))}
              </div>
            )}

            {/* Unit slides right when plus lands */}
            <span
              style={{
                fontFamily: fonts.sans,
                fontSize: unitFontSize,
                fontWeight: 300,
                color: getNumberColor(),
                opacity: 0.9,
                lineHeight: 1,
                transform: `translateX(${unitSlideX}px)`
              }}
            >
              {unit}
            </span>
          </div>

          {/* Bottom label - staggered entrance */}
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: labelFontSize,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              opacity: labelOpacity,
              transform: `translateY(${labelY}px)`,
              textAlign: "center"
            }}
          >
            {bottomLabel}
          </div>
        </div>
      </div>

      <ScanLines opacity={0.02} />
      <Vignette intensity={0.5} />
    </AbsoluteFill>
  );
};

// ============ FLIP TRANSITION ============
const FlipTransition: React.FC<{
  showFirst: boolean;
  flipProgress: number;
  children: [React.ReactNode, React.ReactNode];
}> = ({ showFirst, flipProgress, children }) => {
  // First element flips out (0 to -90 degrees), second flips in (90 to 0 degrees)
  const firstRotation = interpolate(flipProgress, [0, 0.5], [0, -90], {
    extrapolateRight: "clamp"
  });

  const secondRotation = interpolate(flipProgress, [0.5, 1], [90, 0], {
    extrapolateLeft: "clamp"
  });

  const firstOpacity = interpolate(flipProgress, [0, 0.5], [1, 0], {
    extrapolateRight: "clamp"
  });

  const secondOpacity = interpolate(flipProgress, [0.5, 1], [0, 1], {
    extrapolateLeft: "clamp"
  });

  return (
    <div style={{ perspective: 1200, perspectiveOrigin: "center center" }}>
      {/* First element - flips out */}
      {flipProgress < 0.5 && (
        <div
          style={{
            transform: `rotateX(${firstRotation}deg)`,
            transformOrigin: "center bottom",
            opacity: firstOpacity,
            backfaceVisibility: "hidden"
          }}
        >
          {children[0]}
        </div>
      )}

      {/* Second element - flips in */}
      {flipProgress >= 0.5 && (
        <div
          style={{
            transform: `rotateX(${secondRotation}deg)`,
            transformOrigin: "center top",
            opacity: secondOpacity,
            backfaceVisibility: "hidden"
          }}
        >
          {children[1]}
        </div>
      )}
    </div>
  );
};

// ============ RELIEF SCENE ============
type ReliefSceneProps = {
  value: string;
  unit: string;
  label: string;
  successColor: string;
  valueFontSize: number;
  unitFontSize: number;
  labelFontSize: number;
  valueUnitGap: number;
  verticalGap: number;
};

const ReliefScene: React.FC<ReliefSceneProps> = ({
  value,
  unit,
  label,
  successColor,
  valueFontSize,
  unitFontSize,
  labelFontSize,
  valueUnitGap,
  verticalGap
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Spring entrance - same config as counter
  const entranceProgress = spring({
    frame,
    fps,
    config: ENTRANCE_SPRING
  });

  const entranceY = interpolate(entranceProgress, [0, 1], [60, 0], {
    extrapolateRight: "clamp"
  });

  const entranceOpacity = interpolate(entranceProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  // Subtle scale growth
  const scaleGrowth = interpolate(frame, [0, durationInFrames], [0.95, 1.0], {
    extrapolateRight: "clamp"
  });

  // 3D perspective
  const rotateY = interpolate(frame, [0, durationInFrames], [5, -5], {
    extrapolateRight: "clamp"
  });

  // Staggered label (3 frames after number)
  const labelProgress = spring({
    frame: frame - 3,
    fps,
    config: ENTRANCE_SPRING
  });

  // Gentle breathing animation
  const breathe = 1 + Math.sin(frame * 0.08) * 0.015;

  // Checkmark animation
  const checkProgress = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 200 }
  });

  // Success particles burst
  const burstProgress = spring({
    frame: frame - 5,
    fps,
    config: { damping: 30, stiffness: 100 }
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background
      }}
    >
      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(${colors.border} 1px, transparent 1px),
            linear-gradient(90deg, ${colors.border} 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.2
        }}
      />

      {/* Success particles */}
      <FloatingParticles count={25} color={successColor} seed="success" />

      {/* Success burst rings */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: interpolate(burstProgress, [0, 1], [100, 400 + i * 150]),
            height: interpolate(burstProgress, [0, 1], [100, 400 + i * 150]),
            borderRadius: "50%",
            border: `2px solid ${successColor}`,
            opacity: interpolate(burstProgress, [0, 0.3, 1], [0, 0.5 - i * 0.15, 0]),
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
          }}
        />
      ))}

      {/* Central glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${successColor}25 0%, transparent 60%)`,
          opacity: entranceOpacity * 0.7
        }}
      />

      {/* 3D Perspective Container */}
      <div
        style={{
          perspective: 1000,
          perspectiveOrigin: "center center"
        }}
      >
        {/* Content with 3D transforms */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: verticalGap,
            opacity: entranceOpacity,
            transform: `
              translateY(${entranceY}px)
              rotateX(15deg)
              rotateY(${rotateY}deg)
              scale(${scaleGrowth * breathe})
            `,
            transformStyle: "preserve-3d"
          }}
        >
          {/* Checkmark badge */}
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              backgroundColor: successColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${checkProgress})`,
              boxShadow: `0 0 40px ${successColor}50`
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke={colors.background}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={30}
                strokeDashoffset={interpolate(checkProgress, [0, 1], [30, 0])}
              />
            </svg>
          </div>

          {/* Main number */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: valueUnitGap
            }}
          >
            <span
              style={{
                fontFamily: fonts.serif,
                fontSize: valueFontSize,
                fontWeight: 400,
                color: successColor,
                lineHeight: 1,
                textShadow: `0 0 60px ${successColor}40`
              }}
            >
              {value}
            </span>
            <span
              style={{
                fontSize: unitFontSize,
                fontFamily: fonts.sans,
                fontWeight: 300,
                color: colors.cream,
                lineHeight: 1
              }}
            >
              {unit}
            </span>
          </div>

          {/* Label - staggered */}
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: labelFontSize,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              opacity: interpolate(labelProgress, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(labelProgress, [0, 1], [20, 0])}px)`,
              textAlign: "center"
            }}
          >
            {label}
          </div>
        </div>
      </div>

      <ScanLines opacity={0.02} />
      <Vignette intensity={0.35} />
    </AbsoluteFill>
  );
};

// ============ CTA SCENE ============
type CTASceneProps = {
  brandName: string;
  tagline: string;
  ctaText: string;
  url: string;
  accentColor: string;
  brandFontSize: number;
  taglineFontSize: number;
  ctaFontSize: number;
  urlFontSize: number;
  verticalGap: number;
  ctaPaddingX: number;
  ctaPaddingY: number;
};

const CTAScene: React.FC<CTASceneProps> = ({
  brandName,
  tagline,
  ctaText,
  url,
  accentColor,
  brandFontSize,
  taglineFontSize,
  ctaFontSize,
  urlFontSize,
  verticalGap,
  ctaPaddingX,
  ctaPaddingY
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered fade-ins with smooth springs
  const brandProgress = spring({
    frame,
    fps,
    config: { damping: 30, stiffness: 80 }
  });

  const taglineProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 30, stiffness: 80 }
  });

  const ctaProgress = spring({
    frame: frame - 16,
    fps,
    config: { damping: 30, stiffness: 80 }
  });

  const urlProgress = spring({
    frame: frame - 24,
    fps,
    config: { damping: 30, stiffness: 80 }
  });

  // Subtle ambient glow pulse
  const glowIntensity = interpolate(Math.sin(frame * 0.06), [-1, 1], [0.4, 0.7]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background
      }}
    >
      {/* Subtle radial gradient backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at center, ${accentColor}08 0%, transparent 50%)`
        }}
      />

      {/* Minimal floating particles */}
      <FloatingParticles count={12} color={accentColor} seed="cta-minimal" />

      {/* Content stack */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: verticalGap
        }}
      >
        {/* Brand name - large, confident */}
        <div
          style={{
            opacity: interpolate(brandProgress, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(brandProgress, [0, 1], [30, 0])}px)`
          }}
        >
          <div
            style={{
              fontFamily: fonts.serif,
              fontSize: brandFontSize,
              color: colors.cream,
              letterSpacing: "-0.02em",
              fontWeight: 400
            }}
          >
            {brandName}
          </div>
        </div>

        {/* Tagline - subtle, secondary */}
        <div
          style={{
            opacity: interpolate(taglineProgress, [0, 1], [0, 0.7]),
            transform: `translateY(${interpolate(taglineProgress, [0, 1], [20, 0])}px)`
          }}
        >
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: taglineFontSize,
              color: colors.mutedForeground,
              textTransform: "uppercase",
              letterSpacing: "0.3em"
            }}
          >
            {tagline}
          </div>
        </div>

        {/* Divider line */}
        <div
          style={{
            width: interpolate(taglineProgress, [0, 1], [0, 120]),
            height: 1,
            backgroundColor: accentColor,
            opacity: 0.5
          }}
        />

        {/* CTA - clean button */}
        <div
          style={{
            opacity: interpolate(ctaProgress, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(ctaProgress, [0, 1], [20, 0])}px)`
          }}
        >
          <div
            style={{
              padding: `${ctaPaddingY}px ${ctaPaddingX}px`,
              backgroundColor: accentColor,
              borderRadius: 6,
              boxShadow: `0 0 ${60 * glowIntensity}px ${accentColor}40`
            }}
          >
            <span
              style={{
                fontFamily: fonts.sans,
                fontSize: ctaFontSize,
                fontWeight: 600,
                color: colors.background,
                letterSpacing: "0.02em"
              }}
            >
              {ctaText}
            </span>
          </div>
        </div>

        {/* URL */}
        <div
          style={{
            opacity: interpolate(urlProgress, [0, 1], [0, 0.5]),
            transform: `translateY(${interpolate(urlProgress, [0, 1], [15, 0])}px)`
          }}
        >
          <span
            style={{
              fontFamily: fonts.mono,
              fontSize: urlFontSize,
              color: colors.mutedForeground,
              letterSpacing: "0.15em"
            }}
          >
            {url}
          </span>
        </div>
      </div>

      <ScanLines opacity={0.015} />
      <Vignette intensity={0.35} />
    </AbsoluteFill>
  );
};

// ============ MAIN COMPOSITION ============
export const LinkedInAd: React.FC<LinkedInAdProps> = ({ counter, relief, cta, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Transition duration for slide effects
  const SLIDE_DURATION = 30; // 1 second

  // ---- TRANSITION 1: Counter → Relief ----
  const slide1Start = TIMING.transitionStart;
  const slide1End = TIMING.transitionEnd;
  const slide1Progress =
    frame >= slide1Start && frame < slide1End
      ? spring({
          frame: frame - slide1Start,
          fps,
          config: { damping: 28, stiffness: 120 },
          durationInFrames: slide1End - slide1Start
        })
      : frame >= slide1End
        ? 1
        : 0;

  // ---- TRANSITION 2: Relief → CTA ----
  const slide2Start = TIMING.closingStart - SLIDE_DURATION;
  const slide2End = TIMING.closingStart + 15; // Overlap slightly
  const slide2Progress =
    frame >= slide2Start && frame < slide2End
      ? spring({
          frame: frame - slide2Start,
          fps,
          config: { damping: 28, stiffness: 120 },
          durationInFrames: SLIDE_DURATION + 15
        })
      : frame >= slide2End
        ? 1
        : 0;

  // Counter slides up and out
  const counterSlideY = interpolate(slide1Progress, [0, 1], [0, -100], {
    extrapolateRight: "clamp"
  });

  // Relief slides in, then slides out
  const reliefSlideY =
    interpolate(slide1Progress, [0, 1], [100, 0], { extrapolateRight: "clamp" }) +
    interpolate(slide2Progress, [0, 1], [0, -100], { extrapolateRight: "clamp" });

  // CTA slides up from below
  const ctaSlideY = interpolate(slide2Progress, [0, 1], [100, 0], {
    extrapolateRight: "clamp"
  });

  // Visibility
  const showCounter = frame < slide1End;
  const showRelief = frame >= slide1Start && frame < slide2End;
  const showCTA = frame >= slide2Start;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.background, overflow: "hidden" }}>
      {/* Counter Scene - slides up and out */}
      {showCounter && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${counterSlideY}%)`,
            opacity: interpolate(slide1Progress, [0, 0.8, 1], [1, 1, 0], {
              extrapolateRight: "clamp"
            })
          }}
        >
          <Sequence from={0} durationInFrames={slide1End} premountFor={30}>
            <CounterScene
              topLabel={counter.topLabel}
              maxValue={counter.maxValue}
              unit={counter.unit}
              bottomLabel={counter.bottomLabel}
              dangerColor={counter.dangerColor}
              accentColor={accentColor}
              numberFontSize={counter.numberFontSize}
              unitFontSize={counter.unitFontSize}
              labelFontSize={counter.labelFontSize}
              plusFontSize={counter.plusFontSize}
              plusColor={counter.plusColor}
              plusSlideDistance={counter.plusSlideDistance}
              plusOffsetX={counter.plusOffsetX}
              plusOffsetY={counter.plusOffsetY}
              plusStartY={counter.plusStartY}
              dustOffsetX={counter.dustOffsetX}
              dustOffsetY={counter.dustOffsetY}
              dustDelayFrames={counter.dustDelayFrames}
              verticalGap={counter.verticalGap}
            />
          </Sequence>
        </div>
      )}

      {/* Relief Scene - slides in, holds, then slides out */}
      {showRelief && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${reliefSlideY}%)`,
            opacity:
              interpolate(slide1Progress, [0, 0.3, 1], [0, 1, 1], { extrapolateLeft: "clamp" }) *
              interpolate(slide2Progress, [0, 0.7, 1], [1, 1, 0], { extrapolateRight: "clamp" })
          }}
        >
          <Sequence from={slide1Start} durationInFrames={slide2End - slide1Start} premountFor={30}>
            <ReliefScene
              value={relief.value}
              unit={relief.unit}
              label={relief.label}
              successColor={relief.successColor}
              valueFontSize={relief.valueFontSize}
              unitFontSize={relief.unitFontSize}
              labelFontSize={relief.labelFontSize}
              valueUnitGap={relief.valueUnitGap}
              verticalGap={relief.verticalGap}
            />
          </Sequence>
        </div>
      )}

      {/* CTA Scene - slides up from below */}
      {showCTA && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${ctaSlideY}%)`,
            opacity: interpolate(slide2Progress, [0, 0.3, 1], [0, 1, 1], {
              extrapolateLeft: "clamp"
            })
          }}
        >
          <Sequence
            from={slide2Start}
            durationInFrames={TIMING.closingEnd - slide2Start}
            premountFor={30}
          >
            <CTAScene
              brandName={cta.brandName}
              tagline={cta.tagline}
              ctaText={cta.ctaText}
              url={cta.url}
              accentColor={accentColor}
              brandFontSize={cta.brandFontSize}
              taglineFontSize={cta.taglineFontSize}
              ctaFontSize={cta.ctaFontSize}
              urlFontSize={cta.urlFontSize}
              verticalGap={cta.verticalGap}
              ctaPaddingX={cta.ctaPaddingX}
              ctaPaddingY={cta.ctaPaddingY}
            />
          </Sequence>
        </div>
      )}
    </AbsoluteFill>
  );
};
