import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `Protein every day — shop Herbalife with ${site.distributorName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#0f4d33,#16714a)", color: "#fff" }}>
        <div style={{ fontSize: 30, color: "#f4c27f", letterSpacing: 4, textTransform: "uppercase" }}>For GLP-1 users & anyone eating less</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 20, lineHeight: 1.1 }}>Protein every day — even when your appetite is small.</div>
        <div style={{ fontSize: 34, marginTop: 30 }}>{`Shop Herbalife with ${site.distributorName} · ${site.phoneDisplay}`}</div>
        <div style={{ fontSize: 22, marginTop: 18, opacity: 0.8 }}>{site.distributorTitle}</div>
      </div>
    ),
    size
  );
}
