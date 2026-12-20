import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          background: "linear-gradient(135deg, #F5A524 0%, #FF7A1A 100%)",
          color: "#0B1426",
          fontSize: 30,
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        RB
      </div>
    ),
    { ...size }
  );
}
