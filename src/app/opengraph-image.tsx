import { ImageResponse } from "next/og";

export const alt = "Coday Awahmed - Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#030712",
          color: "#f9fafb",
        }}
      >
        <div style={{ fontSize: 28, color: "#a78bfa", marginBottom: 24 }}>
          Portfolio
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.1 }}>
          Coday Awahmed
        </div>
        <div style={{ fontSize: 40, color: "#9ca3af", marginTop: 24 }}>
          Full-Stack Developer · React & C#/ASP.NET Core
        </div>
        <div
          style={{
            width: 160,
            height: 6,
            marginTop: 48,
            background: "linear-gradient(90deg, #8b5cf6, #06b6d4)",
          }}
        />
      </div>
    ),
    size
  );
}
