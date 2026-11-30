import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "Veltrith — One reply. Then back to work.";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

const logoMark = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><g fill="#ffffff"><path fill-rule="evenodd" d="M24 38H68L128 142H188L232 38L128 218ZM104 154H152V190H104Z"/></g></svg>`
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
                borderRadius: 22,
                background: `linear-gradient(135deg, ${siteConfig.palette.violet}, ${siteConfig.palette.cyan})`,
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
                  backgroundPosition: "center",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.04em" }}>VELTRITH</div>
              <div style={{ fontSize: 18, color: siteConfig.palette.violet, letterSpacing: "0.16em" }}>
                ONE REPLY AT A TIME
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
            CHROME EXTENSION
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-0.06em", lineHeight: 1 }}>
            One reply.
          </div>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-0.06em", lineHeight: 1 }}>
            Then back to work.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, maxWidth: 940 }}>
            Veltrith drafts a reply in your voice and drops it into the comment box. You edit it and press send.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 18 }}>
          <div style={{ display: "flex", padding: "10px 18px", backgroundColor: siteConfig.palette.violet, color: siteConfig.palette.paper }}>
            LINKEDIN
          </div>
          <div style={{ display: "flex", padding: "10px 18px", backgroundColor: siteConfig.palette.cyan, color: siteConfig.palette.paper }}>
            X
          </div>
          <div style={{ display: "flex", padding: "10px 18px", border: `2px solid ${siteConfig.palette.ink}` }}>
            YOU PRESS SEND
          </div>
        </div>
      </div>
    ),
    size
  );
}
