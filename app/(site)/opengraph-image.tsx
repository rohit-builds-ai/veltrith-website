import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "Veltrith — Presence with intent";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: siteConfig.palette.paper,
          color: siteConfig.palette.ink,
          padding: 72,
          fontFamily: "monospace"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                width: 84,
                height: 84,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: siteConfig.palette.ink,
                color: siteConfig.palette.light,
                fontSize: 52,
                fontWeight: 700
              }}
            >
              V
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.04em" }}>VELTRITH</div>
              <div style={{ fontSize: 18, color: siteConfig.palette.ember, letterSpacing: "0.16em" }}>
                PRESENCE LAYER
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "12px 20px",
              border: `2px solid ${siteConfig.palette.ink}`,
              fontSize: 18,
              letterSpacing: "0.12em"
            }}
          >
            LOCAL-FIRST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: "-0.06em", lineHeight: 1 }}>
            Presence with intent.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, maxWidth: 940 }}>
            A signal layer for LinkedIn and X engagement, routed through one calm console.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 18 }}>
          <div style={{ display: "flex", padding: "10px 18px", backgroundColor: siteConfig.palette.ember, color: siteConfig.palette.paper }}>
            AGENT
          </div>
          <div style={{ display: "flex", padding: "10px 18px", border: `2px solid ${siteConfig.palette.ink}` }}>
            RELAY
          </div>
          <div style={{ display: "flex", padding: "10px 18px", border: `2px solid ${siteConfig.palette.ink}` }}>
            CONSOLE
          </div>
        </div>
      </div>
    ),
    size
  );
}
