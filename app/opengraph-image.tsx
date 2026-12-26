import { ImageResponse } from "next/og";

export const alt = "Ashutosh Singh — Backend / Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          padding: 64,
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#a3e635",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#131316",
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            AS
          </div>
          <div style={{ color: "#a1a1aa", fontSize: 24, letterSpacing: 6, textTransform: "uppercase" }}>
            Backend / Full-Stack Developer
          </div>
        </div>
        <div
          style={{
            color: "#fafafa",
            fontSize: 68,
            fontWeight: 700,
            letterSpacing: -2,
            lineHeight: 1.08,
            maxWidth: 1000,
          }}
        >
          Production systems across hotel, telematics &amp; geospatial.
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["Hotel platforms", "Real-time telematics", "Geospatial intelligence"].map((t) => (
            <div
              key={t}
              style={{
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: 999,
                padding: "10px 24px",
                color: "#a1a1aa",
                fontSize: 18,
                letterSpacing: 2,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}