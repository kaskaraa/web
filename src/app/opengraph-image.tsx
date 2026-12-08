import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import { COMPANY, TAGLINE } from "./site";

export const alt = `${COMPANY}: ${TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fonts = path.join(process.cwd(), "public", "fonts");
  const [demi, light] = await Promise.all([
    fs.readFile(path.join(fonts, "AvenirNextLTProDemi.otf")),
    fs.readFile(path.join(fonts, "AvenirLTStd-Light.otf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          // Satori cannot read CSS variables: these copy --color-ink and --color-paper in globals.css.
          background: "#141617",
          color: "#f3f4f3",
          padding: 72,
          fontFamily: "Avenir",
        }}
      >
        <div style={{ display: "flex", fontSize: 34 }}>
          <span style={{ fontWeight: 600 }}>Kaskaraa</span>
          <span style={{ fontWeight: 300, marginLeft: 10 }}>Instruments</span>
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>
          {TAGLINE}
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 300, color: "#a9adaf" }}>
          Montreal, Canada · kaskaraa.com
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Avenir", data: demi, weight: 600, style: "normal" },
        { name: "Avenir", data: light, weight: 300, style: "normal" },
      ],
    },
  );
}
