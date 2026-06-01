"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { AnimationItem, RendererType } from "lottie-web";
import { cn } from "@/lib/utils";

type LottiePlayerProps = {
  src: string;
  className?: string;
  ariaLabel?: string;
  renderer?: RendererType;
};

export function LottiePlayer({
  src,
  className,
  ariaLabel,
  renderer = "svg",
}: LottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let animation: AnimationItem | undefined;
    let cancelled = false;

    async function load() {
      if (!containerRef.current) return;

      const res = await fetch(src);
      if (!res.ok) return;

      const animationData: unknown = await res.json();
      if (typeof animationData !== "object" || animationData === null) return;
      if (!containerRef.current || cancelled) return;

      // Ensure a clean container (important if this effect re-runs in dev/strict-mode).
      containerRef.current.innerHTML = "";

      const { default: lottie } = await import("lottie-web");
      if (!containerRef.current || cancelled) return;

      animation = lottie.loadAnimation({
        container: containerRef.current,
        renderer,
        loop: !shouldReduceMotion,
        autoplay: !shouldReduceMotion,
        animationData,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid meet",
        },
      });

      if (shouldReduceMotion) {
        animation.goToAndStop(0, true);
      }
    }

    void load();

    return () => {
      cancelled = true;
      animation?.destroy();
    };
  }, [renderer, shouldReduceMotion, src]);

  return (
    <div
      ref={containerRef}
      className={cn("h-full w-full", className)}
      {...(ariaLabel
        ? { role: "img", "aria-label": ariaLabel }
        : { "aria-hidden": true })}
    />
  );
}

