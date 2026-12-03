import { ImageResponse } from "next/og";
import { Mark } from "@/components/brand/Logo";

// Home-screen icon. Follows LOGO_VARIANT in src/content/brand.ts automatically.

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #1e1915 0%, #0c0a09 100%)",
        }}
      >
        <Mark width={124} height={124} style={{ color: "#ff6a2b" }} />
      </div>
    ),
    size,
  );
}
