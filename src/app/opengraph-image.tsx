import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.identity.name} — ${portfolioData.identity.roleLine}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { identity } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(139, 92, 246, 0.25), transparent 45%), radial-gradient(circle at 15% 85%, rgba(6, 182, 212, 0.2), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              border: "2px solid rgba(139, 92, 246, 0.6)",
              backgroundColor: "rgba(139, 92, 246, 0.14)",
              fontSize: "22px",
              fontWeight: 700,
              color: "#DDD6FE",
            }}
          >
            {identity.initials}
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#22D3EE",
              fontWeight: 600,
            }}
          >
            {identity.roleLine}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            {identity.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 500,
              color: "#A1A1AA",
              lineHeight: 1.3,
              maxWidth: "960px",
            }}
          >
            Building full-stack, AI-powered products with Next.js, FastAPI, Python, and LLMs.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#A1A1AA",
          }}
        >
          <div>Lovely Professional University · CGPA 9.32</div>
          <div style={{ color: "#C4B5FD" }}>NOVA AI · CNN · OS Simulator</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

