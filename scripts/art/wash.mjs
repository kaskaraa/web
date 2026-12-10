// The continuous stain under the stipple: eosin, hematoxylin and red-cell densities turned into
// colour by transmitted light (Beer-Lambert: each stain multiplies what gets through), so pale is
// left only where nothing absorbs (lumens, vessels, mucin, glass). Embedded in the SVG as WebP.
import sharp from "sharp";

// Colour of each stain at density 1, as transmittance per RGB channel, and how strongly it is laid.
const STAINS = {
  E: { rgb: [226, 136, 178], k: 1.0 },
  H: { rgb: [96, 78, 160], k: 0.75 },
  R: { rgb: [210, 65, 90], k: 0.9 },
};

// ch: { E, H, R? } Float32Arrays (W x H) in [0, 1]; mask: optional Uint8Array (1 = tissue).
// Returns a data URI at `outW` px wide.
export async function wash(ch, W, H, outW, { mask, quality = 70 } = {}) {
  const n = W * H, px = Buffer.alloc(n * 4);
  const ln = Object.fromEntries(Object.entries(STAINS).map(([k, s]) => [k, s.rgb.map((v) => Math.log(v / 255) * s.k)]));
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < 3; c++) {
      let a = 0;
      for (const k of ["E", "H", "R"]) if (ch[k]) a += ln[k][c] * ch[k][i];
      px[i * 4 + c] = Math.round(255 * Math.exp(a));
    }
    px[i * 4 + 3] = mask ? (mask[i] ? 255 : 0) : 255;
  }
  const outH = Math.round((outW * H) / W);
  const buf = await sharp(px, { raw: { width: W, height: H, channels: 4 } })
    .resize(outW, outH, { kernel: "lanczos3" })
    .webp({ quality, alphaQuality: 60, effort: 6 })
    .toBuffer();
  return { uri: `data:image/webp;base64,${buf.toString("base64")}`, width: outW, height: outH, bytes: buf.length };
}
