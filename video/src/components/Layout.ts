import { makeTransform, translateX, translateY, scale, rotate } from "@remotion/animation-utils";

export type LayoutTransform = {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
};

export const buildLayoutTransform = (
  base: { x?: number; y?: number; scale?: number; rotate?: number },
  layout: LayoutTransform
) =>
  makeTransform([
    translateX(base.x ?? 0),
    translateY(base.y ?? 0),
    scale(base.scale ?? 1),
    rotate(base.rotate ?? 0),
    translateX(layout.x),
    translateY(layout.y),
    scale(layout.scale),
    rotate(layout.rotate)
  ]);
