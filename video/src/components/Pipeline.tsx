import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { fonts } from "../lib/fonts";
import { springConfigs } from "../lib/animations";

type PipelineProps = {
  assemblyDelay?: number;
  flowSpeed?: number;
};

const stages = ["RECEIVED", "EXTRACTED", "VALIDATED", "SYNCED"];

export const Pipeline: React.FC<PipelineProps> = ({ assemblyDelay = 0, flowSpeed = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - assemblyDelay);

  // Assembly animation (pipeline building)
  const assemblyProgress = spring({
    frame: localFrame,
    fps,
    config: springConfigs.smooth,
    durationInFrames: 60
  });

  // Width of the pipeline
  const pipelineWidth = interpolate(assemblyProgress, [0, 1], [0, 1000], {
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: interpolate(localFrame, [0, 15], [0, 1], {
          extrapolateRight: "clamp"
        })
      }}
    >
      {/* Pipeline track */}
      <div
        style={{
          position: "relative",
          width: pipelineWidth,
          height: 4,
          backgroundColor: colors.border,
          overflow: "hidden"
        }}
      >
        {/* Flowing energy */}
        <PipelineFlow frame={localFrame} flowSpeed={flowSpeed} width={pipelineWidth} />
      </div>

      {/* Stage labels */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: pipelineWidth,
          marginTop: 20
        }}
      >
        {stages.map((stage, index) => (
          <StageNode
            key={stage}
            label={stage}
            index={index}
            assemblyProgress={assemblyProgress}
            localFrame={localFrame}
            fps={fps}
          />
        ))}
      </div>
    </div>
  );
};

type StageNodeProps = {
  label: string;
  index: number;
  assemblyProgress: number;
  localFrame: number;
  fps: number;
};

const StageNode: React.FC<StageNodeProps> = ({
  label,
  index,
  assemblyProgress,
  localFrame,
  fps
}) => {
  // Stagger the appearance of each stage
  const staggerDelay = index * 10;
  const nodeProgress = spring({
    frame: localFrame - staggerDelay,
    fps,
    config: springConfigs.snappy
  });

  const opacity = interpolate(nodeProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp"
  });

  const scale = interpolate(nodeProgress, [0, 1], [0.5, 1], {
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `scale(${scale})`
      }}
    >
      {/* Node dot */}
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: colors.amber,
          marginBottom: 8,
          boxShadow: `0 0 20px ${colors.amber}60`
        }}
      />
      {/* Label */}
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 11,
          color: colors.mutedForeground,
          textTransform: "uppercase",
          letterSpacing: "0.1em"
        }}
      >
        {label}
      </div>
    </div>
  );
};

type PipelineFlowProps = {
  frame: number;
  flowSpeed: number;
  width: number;
};

const PipelineFlow: React.FC<PipelineFlowProps> = ({ frame, flowSpeed, width }) => {
  // Create multiple flowing packets
  const packets = [0, 1, 2, 3];

  return (
    <>
      {packets.map((i) => {
        // Each packet moves across the pipeline
        const offset = (frame * flowSpeed * 3 + i * 80) % (width + 60);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: offset - 30,
              top: -2,
              width: 60,
              height: 8,
              background: `linear-gradient(90deg, transparent, ${colors.amber}, transparent)`,
              opacity: 0.8
            }}
          />
        );
      })}
    </>
  );
};

// Smaller pipeline for the CTA section background
export const MiniPipeline: React.FC<{ opacity?: number }> = ({ opacity = 0.3 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        left: "50%",
        transform: "translateX(-50%)",
        opacity
      }}
    >
      <Pipeline assemblyDelay={0} flowSpeed={0.5} />
    </div>
  );
};
