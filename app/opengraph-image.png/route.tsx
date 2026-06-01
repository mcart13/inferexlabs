import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        backgroundColor: "#050505",
        padding: "60px 80px",
        fontFamily: "system-ui, sans-serif"
      }}
    >
      {/* Top: Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            backgroundColor: "#FBBF24",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <span
            style={{
              color: "#050505",
              fontSize: "24px",
              fontWeight: 700,
              fontFamily: "monospace"
            }}
          >
            IX
          </span>
        </div>
        <span
          style={{
            color: "#fafaf9",
            fontSize: "24px",
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.15em"
          }}
        >
          Inferex Labs
        </span>
      </div>

      {/* Middle: Main headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          maxWidth: "900px"
        }}
      >
        <h1
          style={{
            color: "#fafaf9",
            fontSize: "80px",
            fontWeight: 400,
            lineHeight: 1.0,
            margin: 0,
            fontFamily: "Georgia, serif"
          }}
        >
          AI that
          <br />
          <span style={{ color: "#FBBF24" }}>moves the needle.</span>
        </h1>
        <p
          style={{
            color: "#a1a1aa",
            fontSize: "28px",
            margin: 0,
            lineHeight: 1.4,
            maxWidth: "700px"
          }}
        >
          We integrate AI into your operations to solve high-value business problems. Not science
          projects. Real ROI.
        </p>
      </div>

      {/* Bottom: Services */}
      <div
        style={{
          display: "flex",
          gap: "48px",
          borderTop: "1px solid #27272a",
          paddingTop: "32px",
          width: "100%"
        }}
      >
        {["AI Implementation", "Fixed-Scope Delivery", "Production Systems"].map((item) => (
          <div
            key={item}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px"
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                backgroundColor: "#FBBF24",
                borderRadius: "50%"
              }}
            />
            <span
              style={{
                color: "#fafaf9",
                fontSize: "18px"
              }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>,
    {
      width: 1200,
      height: 630
    }
  );
}
