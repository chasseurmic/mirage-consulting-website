import { ImageResponse } from "next/og";
import { Mark } from "@/components/brand/Logo";

// Favicon. Follows LOGO_VARIANT in src/content/brand.ts automatically.

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0c0a09", borderRadius: 14 }}>
        <Mark width={50} height={50} style={{ color: "#ff6a2b" }} />
      </div>
    ),
    size,
  );
}
