import React from "react";
import { Img, staticFile } from "remotion";
import { buildLayoutTransform, type LayoutTransform } from "./Layout";

export const LogoBadge: React.FC<{
  logoPath: string;
  opacity?: number;
  layout?: LayoutTransform;
}> = ({ logoPath, opacity = 0.6, layout }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 40,
        opacity: layout ? opacity * layout.opacity : opacity,
        display: "flex",
        alignItems: "center",
        gap: 8,
        transform: layout
          ? buildLayoutTransform({ x: 0, y: 0, scale: 1, rotate: 0 }, layout)
          : undefined
      }}
    >
      <Img
        src={staticFile(logoPath)}
        style={{
          width: 28,
          height: 28,
          objectFit: "contain"
        }}
      />
    </div>
  );
};
