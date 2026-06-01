import React, { useEffect, useState } from "react";
import { Lottie, type LottieAnimationData } from "@remotion/lottie";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

export const LottieAsset: React.FC<{
  src: string;
  size?: number;
  opacity?: number;
  className?: string;
  /** Optional color to tint the Lottie animation (uses CSS filter) */
  tintColor?: string;
}> = ({ src, size = 120, opacity = 1, className, tintColor }) => {
  const [handle] = useState(() => delayRender("Loading Lottie animation"));
  const [animationData, setAnimationData] = useState<LottieAnimationData | null>(null);

  useEffect(() => {
    fetch(staticFile(src))
      .then((data) => data.json())
      .then((json) => {
        setAnimationData(json);
        continueRender(handle);
      })
      .catch((err) => {
        cancelRender(err);
      });
  }, [handle, src]);

  if (!animationData) {
    return null;
  }

  // Create a CSS filter to tint the Lottie to a specific color
  // This uses a combination of sepia, saturate, brightness, and hue-rotate
  const getTintFilter = (color: string): string => {
    // For yellow/amber tints (like brand colors), use these values
    // This converts grayscale/white elements to the target color
    if (
      color.toLowerCase().includes("f5a") ||
      color.toLowerCase().includes("amber") ||
      color === "#f5a623"
    ) {
      // Amber/yellow tint
      return "sepia(100%) saturate(300%) brightness(100%) hue-rotate(5deg)";
    }
    // Default: just apply sepia for a warm tint
    return "sepia(100%) saturate(200%) brightness(110%) hue-rotate(10deg)";
  };

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        opacity,
        filter: tintColor ? getTintFilter(tintColor) : undefined
      }}
    >
      <Lottie animationData={animationData} />
    </div>
  );
};
