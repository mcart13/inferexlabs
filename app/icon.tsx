import { ImageResponse } from "next/og";

// Image metadata - Google requires at least 48x48, recommends multiples of 48
export const size = {
  width: 48,
  height: 48
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#147B90",
        borderRadius: "4px"
      }}
    >
      <span
        style={{
          fontSize: "20px",
          fontWeight: 700,
          fontFamily: "monospace",
          color: "#FFFFFF",
          letterSpacing: "-0.02em"
        }}
      >
        IX
      </span>
    </div>,
    {
      ...size
    }
  );
}
