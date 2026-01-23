import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";
import { springConfigs } from "../lib/animations";

type CounterProps = {
  startValue: number;
  endValue: number;
  duration: number; // in frames
  delay?: number;
  prefix?: string;
  suffix?: string;
  fontSize?: number;
  color?: string;
  flickerLastDigits?: number;
};

export const Counter: React.FC<CounterProps> = ({
  startValue,
  endValue,
  duration,
  delay = 0,
  prefix = "",
  suffix = "",
  fontSize = 200,
  color = colors.cream,
  flickerLastDigits = 0
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate progress with spring
  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfigs.smooth,
    durationInFrames: duration
  });

  // Interpolate the value
  const currentValue = interpolate(progress, [0, 1], [startValue, endValue], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // Format the number with commas
  const formattedValue = formatNumber(Math.round(currentValue), flickerLastDigits, frame);

  return (
    <div
      style={{
        fontFamily: fonts.serif,
        fontSize,
        color,
        fontVariantNumeric: "tabular-nums"
      }}
    >
      {prefix}
      {formattedValue}
      {suffix}
    </div>
  );
};

// Format number with commas and optional flickering
function formatNumber(value: number, flickerDigits: number, frame: number): string {
  const str = value.toLocaleString("en-US");

  if (flickerDigits <= 0) {
    return str;
  }

  // Get the numeric part (without commas) to manipulate
  const numericStr = value.toString();
  const lastDigits = numericStr.slice(-flickerDigits);

  // Create a flickering effect on the last digits
  const flickeredDigits = lastDigits
    .split("")
    .map((digit, i) => {
      // Flicker rate varies per digit
      const flickerRate = 3 + i;
      const shouldFlicker = frame % flickerRate === 0;
      if (shouldFlicker) {
        // Randomly vary the digit slightly
        const delta = Math.floor(Math.random() * 3) - 1;
        const newDigit = Math.max(0, Math.min(9, parseInt(digit, 10) + delta));
        return newDigit.toString();
      }
      return digit;
    })
    .join("");

  // Reconstruct with commas
  const newValue = parseInt(numericStr.slice(0, -flickerDigits) + flickeredDigits, 10);
  return newValue.toLocaleString("en-US");
}

// Simpler counter that just displays a value with animation
type AnimatedCounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  fontSize?: number;
  color?: string;
  label?: string;
  labelColor?: string;
};

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  prefix = "",
  suffix = "",
  fontSize = 48,
  color = colors.cream,
  label,
  labelColor = colors.mutedForeground
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: springConfigs.snappy
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale})`
      }}
    >
      <div
        style={{
          fontFamily: fonts.serif,
          fontSize,
          color,
          fontVariantNumeric: "tabular-nums"
        }}
      >
        {prefix}
        {value.toLocaleString("en-US")}
        {suffix}
      </div>
      {label && (
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: fontSize * 0.2,
            color: labelColor,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginTop: 8
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
