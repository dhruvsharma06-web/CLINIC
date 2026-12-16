/**
 * Build-time PNGs served from routes that END IN .png (app/og.png, app/apple-touch-icon.png),
 * so every static host sends Content-Type: image/png without header overrides.
 * Only confirmed facts are drawn: placeholder values are left out, never printed.
 */
import { ImageResponse } from "next/og";
import { clinic, isPlaceholder } from "@/content/clinic";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Physiotherapy clinic: back, neck, knee, shoulder and sports injuries";
export const APPLE_SIZE = { width: 180, height: 180 };

export function ogImage() {
  const name = isPlaceholder(clinic.name) ? "Physiotherapy Clinic" : clinic.name;
  const where = isPlaceholder(clinic.locality) ? "" : clinic.locality;
  const areas = ["Back", "Neck", "Knee", "Shoulder", "Sports injury"];
  const headline = isPlaceholder(clinic.tagline) ? "Physiotherapy that gets you moving." : clinic.tagline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #f0fbfa 0%, #ade6e2 100%)",
          color: "#0a2626",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "#186361", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="48" height="48" viewBox="0 0 64 64">
              <path d="M32 14v36M24 21h16M22.5 29h19M24 37h16M25.5 45h13" stroke="#d6f3f1" strokeWidth="4" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 36, fontWeight: 700 }}>{name}</div>
            {where ? <div style={{ fontSize: 26, color: "#186361" }}>{where}</div> : null}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, maxWidth: 900 }}>
          {headline}
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {areas.map((a) => (
            <div key={a} style={{ display: "flex", padding: "12px 24px", borderRadius: 999, background: "#ffffff", fontSize: 26, fontWeight: 600, color: "#17504f" }}>
              {a}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

export function appleTouchIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#186361" }}>
        <svg width="120" height="120" viewBox="0 0 64 64">
          <path d="M32 14v36M24 21h16M22.5 29h19M24 37h16M25.5 45h13" stroke="#d6f3f1" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    ),
    APPLE_SIZE,
  );
}
