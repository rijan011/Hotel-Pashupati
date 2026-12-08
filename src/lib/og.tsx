import { ImageResponse } from "next/og";
export const ogSize = { width: 1200, height: 630 };
export function og(kicker: string, title: string, sub: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#110e0b", color: "#f6efe2", fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#c99a4b", textTransform: "uppercase" }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.02, maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 32, marginTop: 24, color: "#cbbfa9", fontFamily: "sans-serif" }}>{sub}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#cbbfa9", fontFamily: "sans-serif", borderTop: "1px solid #3b332b", paddingTop: 24 }}>
          <span>hotelpashupati.com.np</span><span>985-5085204</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
