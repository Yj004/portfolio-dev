import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Yashjeet Singh — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335", "#FBBC05", "#4285F4"];
const name = "Yashjeet";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "#ffffff",
        }}
      >
        <div style={{ display: "flex", marginBottom: 24 }}>
          {name.split("").map((char, i) => (
            <span key={i} style={{ fontSize: 56, color: colors[i], fontWeight: 400 }}>
              {char}
            </span>
          ))}
        </div>
        <p style={{ fontSize: 36, color: "#202124", margin: 0 }}>Yashjeet Singh</p>
        <p style={{ fontSize: 24, color: "#5f6368", marginTop: 12 }}>
          Software Engineer · GCP · Backend · GenAI
        </p>
        <p style={{ fontSize: 18, color: "#1a73e8", marginTop: 24 }}>
          1M+ events/day · 99.9% uptime · Portfolio Search
        </p>
      </div>
    ),
    { ...size }
  );
}
