import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: the "GK" mark + node dots on the dark brand tile.
 *  Built from divs + text only so Satori renders it reliably. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          background: "#0a0e17",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>
          <span style={{ color: "#22d3ee" }}>G</span>
          <span style={{ color: "#e8ecf4" }}>K</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ display: "flex", width: 11, height: 11, borderRadius: 999, background: "#8b5cf6" }} />
          <div style={{ display: "flex", width: 11, height: 11, borderRadius: 999, background: "#22d3ee" }} />
          <div style={{ display: "flex", width: 11, height: 11, borderRadius: 999, background: "#5eead4" }} />
        </div>
      </div>
    ),
    size,
  );
}
