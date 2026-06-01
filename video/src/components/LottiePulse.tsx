import React, { useEffect, useState } from "react";
import { Lottie, type LottieAnimationData } from "@remotion/lottie";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

export const LottiePulse: React.FC<{
  src?: string;
  size?: number;
  opacity?: number;
  className?: string;
}> = ({ src = "lottie/pulse.json", size = 220, opacity = 0.6, className }) => {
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

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        opacity
      }}
    >
      <Lottie animationData={animationData} />
    </div>
  );
};
