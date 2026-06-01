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
        backgroundColor: "#F9F6F1",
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
            backgroundColor: "#147B90",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <span
            style={{
              color: "#FFFFFF",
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
            color: "#161D2D",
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
          maxWidth: "940px"
        }}
      >
        <h1
          style={{
            color: "#161D2D",
            fontSize: "78px",
            fontWeight: 500,
            lineHeight: 1.0,
            margin: 0,
            fontFamily: "Georgia, serif"
          }}
        >
          More bookings.
          <br />
          <span style={{ color: "#147B90" }}>Less follow-up chaos.</span>
        </h1>
        <p
          style={{
            color: "#5D6779",
            fontSize: "28px",
            margin: 0,
            lineHeight: 1.4,
            maxWidth: "760px"
          }}
        >
          Simple automation systems for Branson businesses that capture missed inquiries, speed up
          follow-up, and reduce repetitive admin work.
        </p>
      </div>

      {/* Bottom: Value points */}
      <div
        style={{
          display: "flex",
          gap: "48px",
          borderTop: "1px solid #E2DACE",
          paddingTop: "32px",
          width: "100%"
        }}
      >
        {["Capture missed inquiries", "Faster follow-up", "Branson, Missouri"].map((item) => (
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
                backgroundColor: "#147B90",
                borderRadius: "50%"
              }}
            />
            <span
              style={{
                color: "#161D2D",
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
