import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "Veltrith — Draft replies in your voice.";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

const logoMark = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><g fill="${siteConfig.palette.paper}"><path fill-rule="evenodd" d="M24 38H68L128 142H188L232 38L128 218ZM104 154H152V190H104Z"/></g></svg>`
)}`;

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
          fontFamily: "sans-serif"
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
                borderRadius: 22,
                background: siteConfig.palette.ink,
                padding: 16
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  backgroundImage: `url(${logoMark})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.04em" }}>Veltrith</div>
              <div style={{ fontSize: 18, color: siteConfig.palette.accent }}>
                Draft replies in your voice
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "12px 20px",
              border: `2px solid ${siteConfig.palette.ink}`,
              fontSize: 18
            }}
          >
            Chrome extension
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-0.06em", lineHeight: 1 }}>
            Reply with your
          </div>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-0.06em", lineHeight: 1 }}>
            own voice.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, maxWidth: 940 }}>
            Veltrith reads visible posts, stages a draft for review, and can auto-post when you enable it.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 18 }}>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              backgroundColor: siteConfig.palette.accent,
              color: siteConfig.palette.paper
            }}
          >
            LinkedIn
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              backgroundColor: siteConfig.palette.ink,
              color: siteConfig.palette.paper
            }}
          >
            X
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              border: `2px solid ${siteConfig.palette.ink}`
            }}
          >
            Facebook
          </div>
        </div>
      </div>
    ),
    size
  );
}
