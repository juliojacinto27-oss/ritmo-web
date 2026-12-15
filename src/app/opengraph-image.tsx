import { ImageResponse } from "next/og";

export const alt = "Ritmo Web — Ponle ritmo a tu negocio.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const bars = [0.35, 0.6, 0.48, 0.8, 1];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0A1330 0%, #16224A 100%)",
          padding: 72,
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 84, height: 84, borderRadius: 20, background: "#3D6BFF", display: "flex", position: "relative" }}>
            <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 7 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 7, height: 7, borderRadius: 7, background: "white" }} />
              ))}
            </div>
            <div style={{ position: "absolute", left: 16, bottom: 16, display: "flex", alignItems: "flex-end", gap: 5 }}>
              {bars.map((h, i) => (
                <div key={i} style={{ width: 7, height: 46 * h, borderRadius: 4, background: "white" }} />
              ))}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 46, letterSpacing: -1 }}>
            <span style={{ fontWeight: 800 }}>RITMO</span>
            <span style={{ color: "#3D6BFF" }}>WEB</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>Ponle ritmo a tu negocio.</div>
          <div style={{ fontSize: 34, color: "#B4BFDC", marginTop: 26, maxWidth: 900, lineHeight: 1.3 }}>
            Páginas web, catálogos digitales, menús con QR y tiendas en línea con pedidos por WhatsApp.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 26, color: "#7FE3FF" }}>Lázaro Cárdenas, Mich. · Para todo México</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 120 }}>
            {bars.map((h, i) => (
              <div key={i} style={{ width: 22, height: 120 * h, borderRadius: 12, background: "#3D6BFF" }} />
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
