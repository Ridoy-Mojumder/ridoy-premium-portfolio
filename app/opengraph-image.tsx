import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ridoy Mojumder — Frontend & Framer Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", background: "#040508", color: "#D8D8D8",
          padding: "64px 72px", fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 4 }}>
          <span style={{ color: "#FFFFFF", fontWeight: 800 }}>
            RIDOY<span style={{ color: "#D9432B" }}>.</span>
          </span>
          <span style={{ color: "#9C9C9C" }}>DHAKA · REMOTE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 118, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.95, letterSpacing: -2 }}>
            RIDOY MOJUMDER
          </span>
          <span style={{ fontSize: 40, color: "#D8D8D8", marginTop: 28 }}>
            Frontend &amp; Framer Developer
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#9C9C9C" }}>
          <span>REACT · NEXT.JS · TYPESCRIPT · FRAMER</span>
          <span style={{ color: "#D9432B" }}>●</span>
        </div>
      </div>
    ),
    size,
  );
}
