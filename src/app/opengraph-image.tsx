import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded Open Graph / Twitter card — dark canvas, cyan→violet "pulse" glow,
 *  the wordmark, and the tagline. Generated at build; no external fonts. */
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
          padding: "80px",
          background: "#070b14",
          color: "#e8ecf4",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 640,
            height: 640,
            background: "radial-gradient(circle, rgba(34,211,238,0.28), transparent 62%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            left: -160,
            width: 640,
            height: 640,
            background: "radial-gradient(circle, rgba(139,92,246,0.22), transparent 62%)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", width: 18, height: 18, borderRadius: 999, background: "#22d3ee" }} />
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#8a93a6" }}>
            SECURITY + NETWORK SOLUTIONS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
            <span>GKPulse</span>
            <span style={{ color: "#22d3ee" }}>Grid</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#aab2c2", maxWidth: 900, lineHeight: 1.3 }}>
            {siteConfig.tagline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#e8ecf4", fontWeight: 600 }}>
            gkpulsegrid.com
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#22d3ee" }} />
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#5eead4" }} />
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#8b5cf6" }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
