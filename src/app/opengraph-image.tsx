import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Mark } from "@/components/brand/Logo";

// Social share card. Follows LOGO_VARIANT in src/content/brand.ts automatically.

export const alt = "Mirage Consulting: we make the mirage real";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const assets = join(process.cwd(), "assets");
const [display, mono, bg] = await Promise.all([
  readFile(join(assets, "archivo-expanded-800.ttf")),
  readFile(join(assets, "geist-mono-500.ttf")),
  readFile(join(assets, "og-bg.jpg")),
]);
const bgSrc = `data:image/jpeg;base64,${bg.toString("base64")}`;

export default async function OpenGraphImage() {

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0c0a09", color: "#f3ede4" }}>
        <img src={bgSrc} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover", opacity: 0.62 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: "linear-gradient(180deg, rgba(12,10,9,0.55) 0%, rgba(12,10,9,0.2) 38%, rgba(12,10,9,0.92) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: "56px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Mark width={64} height={64} style={{ color: "#ff6a2b" }} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "Archivo Expanded", fontSize: 34, lineHeight: 1, letterSpacing: -0.5 }}>MIRAGE</span>
              <span style={{ fontFamily: "Geist Mono", fontSize: 13, letterSpacing: 7, marginTop: 8, color: "#b9ae9f" }}>CONSULTING</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Archivo Expanded", fontSize: 92, lineHeight: 0.98, letterSpacing: -3.5 }}>
              <span>We make the</span>
              <span>
                <span style={{ color: "#ff6a2b", marginRight: 22 }}>mirage</span> real.
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 40, fontFamily: "Geist Mono", fontSize: 17, letterSpacing: 3, color: "#b9ae9f" }}>
              <span>SOFTWARE · APPLIED AI · 3D & XR · GAMIFICATION</span>
              <span style={{ color: "#f3ede4" }}>mirage.consulting</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo Expanded", data: display, style: "normal", weight: 800 },
        { name: "Geist Mono", data: mono, style: "normal", weight: 500 },
      ],
    },
  );
}
