import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0B1F3A", color: "#fff" }}>
        <div style={{ width: 140, height: 10, background: "#28B9E8", marginBottom: 40 }} />
        <div style={{ fontSize: 76 }}>{site.name}</div>
        <div style={{ fontSize: 38, color: "#9FDCF2", marginTop: 20 }}>{site.brandLine}</div>
      </div>
    ),
    size,
  );
}
