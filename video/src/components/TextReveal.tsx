import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";
import { springConfigs } from "../lib/animations";

type TextRevealProps = {
  text: string;
  delay?: number;
  duration?: number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  centered?: boolean;
};

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  delay = 0,
  duration = 30,
  fontSize = 24,
  fontFamily = fonts.mono,
  color = colors.cream,
  centered = true
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - delay;

  // Fade in with Y offset
  const enterProgress = spring({
    frame: localFrame,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 20
  });

  // Fade out
  const exitProgress = spring({
    frame: localFrame - duration + 20,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 20
  });

  const opacity =
    interpolate(enterProgress, [0, 1], [0, 1], {
      extrapolateRight: "clamp"
    }) -
    interpolate(exitProgress, [0, 1], [0, 1], {
      extrapolateRight: "clamp"
    });

  const y =
    interpolate(enterProgress, [0, 1], [20, 0], {
      extrapolateRight: "clamp"
    }) +
    interpolate(exitProgress, [0, 1], [0, -20], {
      extrapolateRight: "clamp"
    });

  if (localFrame < 0 || opacity <= 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: centered ? "50%" : undefined,
        top: "50%",
        transform: centered
          ? `translate(-50%, -50%) translateY(${y}px)`
          : `translateY(calc(-50% + ${y}px))`,
        opacity: Math.max(0, Math.min(1, opacity)),
        fontFamily,
        fontSize,
        color,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        whiteSpace: "nowrap"
      }}
    >
      {text}
    </div>
  );
};

// Large headline text reveal
type HeadlineRevealProps = {
  text: string;
  subtext?: string;
  delay?: number;
  fontSize?: number;
  color?: string;
};

export const HeadlineReveal: React.FC<HeadlineRevealProps> = ({
  text,
  subtext,
  delay = 0,
  fontSize = 200,
  color = colors.cream
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - delay;

  const progress = spring({
    frame: localFrame,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 30
  });

  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const y = interpolate(progress, [0, 1], [40, 0], {
    extrapolateRight: "clamp"
  });

  // Subtext appears slightly after
  const subtextProgress = spring({
    frame: localFrame - 15,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 20
  });

  const subtextOpacity = interpolate(subtextProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const subtextY = interpolate(subtextProgress, [0, 1], [20, 0], {
    extrapolateRight: "clamp"
  });

  if (localFrame < 0) {
    return null;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16
      }}
    >
      <div
        style={{
          fontFamily: fonts.serif,
          fontSize,
          color,
          opacity,
          transform: `translateY(${y}px)`
        }}
      >
        {text}
      </div>
      {subtext && (
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: fontSize * 0.15,
            color: colors.mutedForeground,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            opacity: subtextOpacity,
            transform: `translateY(${subtextY}px)`
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};

// Animated underline that draws in
type AnimatedUnderlineProps = {
  width: number;
  delay?: number;
  color?: string;
};

export const AnimatedUnderline: React.FC<AnimatedUnderlineProps> = ({
  width,
  delay = 0,
  color = colors.amber
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfigs.snappy,
    durationInFrames: 30
  });

  const lineWidth = interpolate(progress, [0, 1], [0, width], {
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        width: lineWidth,
        height: 4,
        backgroundColor: color
      }}
    />
  );
};
