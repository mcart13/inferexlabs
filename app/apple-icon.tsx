import { ImageResponse } from "next/og";

// Apple Touch Icon - 180x180 is the recommended size
export const size = {
  width: 180,
  height: 180
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FBBF24",
        borderRadius: "32px"
      }}
    >
      <span
        style={{
          fontSize: "72px",
          fontWeight: 700,
          fontFamily: "monospace",
          color: "#050505",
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
