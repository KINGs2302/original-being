import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} clothing`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Preview card shown when a link is shared on WhatsApp, Instagram, X and so on */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", background: "#2f3a18", color: "#faf9f6",
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: 12 }}>ORIGINAL BEING</div>
        <div style={{ fontSize: 34, marginTop: 24, opacity: 0.8 }}>Hoodies, sweatshirts and original designs</div>
      </div>
    ),
    size
  );
}
