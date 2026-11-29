import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const alt = portfolioConfig.seo.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          backgroundColor: "#0B192C",
          color: "#FFFFFF",
          padding: "64px 72px",
          border: "10px solid #C5A059",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.22em",
              color: "#C5A059",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Official Portfolio
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#CBD5E1",
            }}
          >
            Delhi, India · Khandwa, M.P.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "0.02em",
              lineHeight: 1.05,
            }}
          >
            ANKUSH PATEL
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#E2E8F0",
              fontWeight: 500,
            }}
          >
            {portfolioConfig.personal.identityLine}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 12,
              fontSize: 34,
              color: "#C5A059",
              fontStyle: "italic",
            }}
          >
            {`\u201C${portfolioConfig.personal.headline}\u201D`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(197, 160, 89, 0.35)",
            paddingTop: 24,
            fontSize: 22,
            color: "#CBD5E1",
          }}
        >
          <span>{portfolioConfig.personal.motto}</span>
          <span style={{ color: "#C5A059" }}>Yuva Sansad 2026 · LL.B. Scholar</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
