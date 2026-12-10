// The kaskara on /about, engraved: the blade, fuller, crossguard, grip and pommel of CONTENT.md 3.3,
// redrawn to the same subject (a straight cross-guard with langets, a leather-wrapped grip, a flat
// disc pommel seen edge-on). Light comes from above: hatch lines run along each part and swell in
// weight towards the shadow, and the heavy contour sits on the shadow side only.
// `scale` multiplies every pitch and `wk` every line weight (the phone file is drawn at about 0.3x).
import { fork } from "./rng.mjs";
import { stipple } from "./stipple.mjs";
import { fmt, svgRoot } from "./svg.mjs";

const INK = "#141617";
const ITER = Number(process.env.ART_ITER || 40);

const seg = ([x1, y1, x2, y2]) => `M${fmt(x1)} ${fmt(y1)}L${fmt(x2)} ${fmt(y2)}`;

export function buildSword({ scale, wk, dotR, dots: target }) {
  const out = []; // { w, d }: one path per line weight
  const line = (w, s) => out.push({ w: Math.max(0.35, w) * wk, d: seg(s) });
  const lerp = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));

  // Blade, y 62 (lit edge) to 88 (shadow edge), tip at x 1150. Lines run the length of the blade;
  // they start sparse and hairline under the lit edge and close up and thicken towards the shadow.
  const tipX = (y) => 1090 + 60 * (1 - Math.abs(y - 75) / 13);
  // How far the blade langet reaches at height y; hatch starts just past it.
  const reach = (y) => { const h = Math.abs(y - 75); return h < 5.5 ? 32 * (0.82 + 0.18 * (1 - h / 5.5)) : h < 9 ? 32 * 0.82 * (1 - (h - 5.5) / 3.5) : 0; };
  const from = (y) => 251.5 + reach(y);
  for (let y = 65.5; y < 87.4; ) {
    const t = (y - 62) / 26;
    const inFuller = y > 71 && y < 78;
    if (!inFuller) line(lerp(0.5, 1.4, t * t), [from(y), y, tipX(y) - 1, y]);
    y += scale * lerp(3.4, 1.5, t);
  }
  // Fuller: a groove from the guard to x 980. Its upper wall is in shadow (dense lines), its floor lit.
  for (let y = 71.6; y < 74.6; y += 0.75 * scale) line(lerp(1.1, 0.5, (y - 71.6) / 3), [from(y), y, 980 - (74.6 - y) * 6, y]);
  line(0.45, [from(77.2), 77.2, 975, 77.2]);
  // Contour: hairline on the lit edge, heavy on the shadow edge.
  line(0.6, [250, 62, 1090, 62]);
  line(0.6, [1090, 62, 1150, 75]);
  line(1.5, [250, 88, 1090, 88]);
  line(1.5, [1090, 88, 1150, 75]);

  // Crossguard, x 236 to 250, y 28 to 122: vertical lines thickening towards its shadow (right) half.
  for (let x = 237.2; x < 249.5; x += scale * lerp(2.6, 1.1, (x - 237) / 13)) line(lerp(0.4, 1.2, (x - 237) / 13), [x, 29.5, x, 120.5]);
  line(0.6, [236, 28, 250, 28]);
  line(0.6, [236, 28, 236, 122]);
  line(1.5, [250, 28, 250, 122]);
  line(1.5, [236, 122, 250, 122]);
  // Langets: two pointed tongues from the guard's centre, one over the blade, one over the grip.
  const langet = (x0, dir) => {
    const L = 32 * dir, pts = [[x0, 66], [x0 + L * 0.82, 69.5], [x0 + L, 75], [x0 + L * 0.82, 80.5], [x0, 84]];
    for (let i = 0; i < 4; i++) line(i < 2 ? 0.6 : 1.3, [...pts[i], ...pts[i + 1]]);
    for (let y = 70; y < 83; y += 1.6 * scale) {
      const r = reach(y) * dir;
      if (Math.abs(r) > 3) line(lerp(0.4, 1.0, (y - 70) / 13), [x0 + dir, y, x0 + r - 2 * dir, y]);
    }
  };
  langet(250, 1);
  langet(236, -1);

  // Grip, x 120 to 204 (under the langet), y 66.5 to 83.5: a leather wrap in diagonal bands, each band
  // shaded along its lower edge.
  const [gx0, gx1, gy0, gy1] = [116, 204, 66.5, 83.5];
  line(0.6, [gx0, gy0, 236, gy0]);
  line(1.5, [gx0, gy1, 236, gy1]);
  line(0.6, [gx0, gy0, gx0, gy1]);
  const band = 8.5 * Math.min(scale, 1.6), slant = 6;
  for (let x = gx0 - slant; x < gx1; x += band) {
    const clip = (a) => Math.min(gx1, Math.max(gx0, a));
    // The band edge: a firm line from top to bottom, slanted.
    const xa = clip(x), xb = clip(x + slant);
    if (xb > xa) line(1.1, [xa, gy0 + ((xa - x) / slant) * (gy1 - gy0), xb, gy0 + ((xb - x) / slant) * (gy1 - gy0)]);
    // Shadow under the wrap's overlap: short strokes along the band, thickening downwards.
    for (let k = 1; k <= 3; k++) {
      const off = k * 1.6 * Math.min(scale, 1.6);
      const ya = gy0 + 6 + k * 2.2, yb = gy1 - 0.8;
      const xa2 = clip(x + off + ((ya - gy0) / (gy1 - gy0)) * slant), xb2 = clip(x + off + ((yb - gy0) / (gy1 - gy0)) * slant);
      if (xb2 > xa2 + 0.5) line(0.4 + 0.25 * k, [xa2, ya, xb2, yb]);
    }
  }

  // Pommel: a flat disc seen edge-on (cx 104, rx 9, ry 24) on a short neck, stippled darker to the lower right.
  line(0.6, [108, 70, 116, 70]);
  line(1.3, [108, 80, 116, 80]);
  const S = 8, RX = 9, RY = 24, Wd = 2 * RX * S, Hd = 2 * RY * S, rho = new Float32Array(Wd * Hd);
  let total = 0;
  for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) {
    const u = ((x + 0.5) / S - RX) / RX, v = ((y + 0.5) / S - RY) / RY;
    if (u * u + v * v > 0.96) continue;
    const t = Math.min(1, Math.max(0, 0.5 + 0.5 * (u * 0.5 + v * 0.85)));
    total += rho[y * Wd + x] = 0.12 + 0.88 * t * t;
  }
  const { points } = stipple(rho, Wd, Hd, Math.sqrt(total / target), fork(`sword-${scale}`), ITER);
  const pommelDots = points.map((p) => `M${fmt(104 - RX + p.x / S)} ${fmt(75 - RY + p.y / S)}h0`).join("");
  // Its rim: hairline on the lit (upper left) half, heavy on the shadow half.
  const arc = (a0, a1) => `M${fmt(104 + RX * Math.cos(a0))} ${fmt(75 + RY * Math.sin(a0))}A${RX} ${RY} 0 0 1 ${fmt(104 + RX * Math.cos(a1))} ${fmt(75 + RY * Math.sin(a1))}`;

  const byW = new Map();
  for (const { w, d } of out) {
    const k = fmt(w, 10);
    byW.set(k, (byW.get(k) || "") + d);
  }
  const body = [
    `<g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">`,
    ...[...byW].map(([w, d]) => `<path stroke-width="${w}" d="${d}"/>`),
    `<path stroke-width="${fmt(2 * dotR, 100)}" d="${pommelDots}"/>`,
    `<path stroke-width="${fmt(0.6 * wk, 100)}" d="${arc(Math.PI * 0.75, Math.PI * 1.75)}"/>`,
    `<path stroke-width="${fmt(1.5 * wk, 100)}" d="${arc(-Math.PI * 0.25, Math.PI * 0.75)}"/>`,
    `</g>`,
  ].join("\n");
  return { svg: svgRoot(1200, 150, 1200, 150, body), count: points.length };
}
