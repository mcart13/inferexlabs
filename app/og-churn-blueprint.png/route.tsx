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
      {/* Top: Logo and badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px"
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              backgroundColor: "#FBBF24",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <span
              style={{
                color: "#050505",
                fontSize: "20px",
                fontWeight: 700,
                fontFamily: "monospace"
              }}
            >
              IX
            </span>
          </div>
          <span
            style={{
              color: "#a1a1aa",
              fontSize: "18px",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.1em"
            }}
          >
            Inferex Labs
          </span>
        </div>
        <div
          style={{
            backgroundColor: "#FBBF24",
            color: "#050505",
            padding: "12px 24px",
            fontSize: "14px",
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            fontWeight: 600
          }}
        >
          Free Blueprint
        </div>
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
            fontSize: "72px",
            fontWeight: 400,
            lineHeight: 1.1,
            margin: 0,
            fontFamily: "Georgia, serif"
          }}
        >
          B2B SaaS Churn
          <br />
          <span style={{ color: "#FBBF24" }}>Prediction Blueprint</span>
        </h1>
        <p
          style={{
            color: "#a1a1aa",
            fontSize: "28px",
            margin: 0,
            lineHeight: 1.4
          }}
        >
          Build a proactive churn prediction system that unifies signals and operationalizes
          intervention inside your CS workflow.
        </p>
      </div>

      {/* Bottom: Features list */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          borderTop: "1px solid #27272a",
          paddingTop: "32px",
          width: "100%"
        }}
      >
        {["Reference Architecture", "4-Week Pilot Plan", "Model Selection Guide"].map((item) => (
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
