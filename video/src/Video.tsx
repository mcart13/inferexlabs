import { Sequence, AbsoluteFill } from "remotion";
import { Hook } from "./scenes/Hook";
import { Problem } from "./scenes/Problem";
import { Transformation } from "./scenes/Transformation";
import { CTA } from "./scenes/CTA";
import { timing } from "./lib/animations";
import { colors } from "./lib/colors";

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.background }}>
      {/* Scene 1: Hook (0-150 frames, 0-5s) */}
      <Sequence from={timing.hookStart} durationInFrames={150} premountFor={30}>
        <Hook />
      </Sequence>

      {/* Scene 2: Problem (150-510 frames, 5-17s) */}
      <Sequence from={timing.problemStart} durationInFrames={360} premountFor={30}>
        <Problem />
      </Sequence>

      {/* Scene 3: Transformation (510-900 frames, 17-30s) */}
      <Sequence from={timing.transformStart} durationInFrames={390} premountFor={30}>
        <Transformation />
      </Sequence>

      {/* Scene 4: CTA (900-1350 frames, 30-45s) */}
      <Sequence from={timing.ctaStart} durationInFrames={450} premountFor={30}>
        <CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
