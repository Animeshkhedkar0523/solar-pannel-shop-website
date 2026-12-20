import { ImageResponse } from "next/og";

export const alt = "Razorblink Technology — Rooftop Solar in Lucknow";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0B1426",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontWeight: 700,
            color: "#F5A524",
          }}
        >
          <span>☀</span>
          <span>RAZORBLINK TECHNOLOGY</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08 }}>
            Reliable Solar Power for Lucknow
          </div>
          <div style={{ fontSize: 28, color: "#CBD5E1", maxWidth: 900 }}>
            Engineering sustainable energy independence for the modern era.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#94A3B8",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: "24px",
          }}
        >
          <span>Gomti Nagar, Lucknow, UP</span>
          <span style={{ color: "#22C55E" }}>Free Site Visit • Subsidy Assistance</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
