// The footer wordmark: "kaskaraa" set in Avenir Next Demi by sharp, then stippled in ink.
import sharp from "sharp";
import { fork } from "./rng.mjs";
import { stipple } from "./stipple.mjs";
import { dotPaths, svgRoot } from "./svg.mjs";

const INK = "#141617";
const ITER = Number(process.env.ART_ITER || 40);
const SS = 2; // raster px per display px

export async function buildWordmark({ fontfile, width, pitch, r }) {
  const { data, info } = await sharp({
    text: { text: '<span letter_spacing="-1600">kaskaraa</span>', fontfile, font: "Avenir Next LT Pro Demi", dpi: 2400, rgba: false },
  })
    .trim()
    .resize({ width: width * SS })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;
  const m = new Float32Array(W * H);
  for (let k = 0; k < W * H; k++) m[k] = data[k * C] / 255;
  // Denser within 3 display px of the outline, so the letters keep a crisp edge.
  const rho = new Float32Array(W * H), R = 3 * SS;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x;
    if (m[k] < 0.02) continue;
    let edge = false;
    for (let j = -R; j <= R && !edge; j++) for (let i = -R; i <= R; i++) {
      const xx = x + i, yy = y + j;
      if (i * i + j * j > R * R) continue;
      if (xx < 0 || yy < 0 || xx >= W || yy >= H || m[yy * W + xx] < 0.5) { edge = true; break; }
    }
    rho[k] = m[k] * (edge ? 1 : 1 / 1.4); // the edge band is 1.4x denser than the fill
  }
  const { points, N } = stipple(rho, W, H, pitch * SS, fork(`wordmark-${width}`), ITER);
  const height = Math.round((H / SS) * 10) / 10;
  const dots = points.map((p) => ({ x: p.x / SS, y: p.y / SS, r, c: INK }));
  return { svg: svgRoot(width, height, width, height, dotPaths(dots, { buckets: 1 })), dots, counts: { ink: { N, n: points.length } }, height };
}
