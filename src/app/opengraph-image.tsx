import { ImageResponse } from "next/og";

export const alt = "Yashjeet Singh — Senior AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = [
  "#4285F4",
  "#EA4335",
  "#FBBC05",
  "#4285F4",
  "#34A853",
  "#EA4335",
  "#FBBC05",
  "#4285F4",
];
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
            <span
              key={`${char}-${i}`}
              style={{ fontSize: 56, color: colors[i], fontWeight: 400 }}
            >
              {char}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#202124" }}>
          Yashjeet Singh
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#5f6368", marginTop: 12 }}>
          Senior AI Engineer · GCP · Backend · GenAI
        </div>
        <div style={{ display: "flex", fontSize: 18, color: "#1a73e8", marginTop: 24 }}>
          1M+ events/day · 99.9% uptime · Portfolio Search
        </div>
      </div>
    ),
    { ...size }
  );
}
