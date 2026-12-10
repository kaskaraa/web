// A transverse section of colonic wall (mucosa, submucosa, muscularis propria) on a 75 x 25 mm
// glass slide, stippled in H&E colours. Units: millimetres in the model, 20 SVG units per mm.
import { fork } from "./rng.mjs";
import { makeNoise } from "./noise.mjs";
import { stipple, tileDots } from "./stipple.mjs";
import { dotPaths, pathData, fmt, svgRoot } from "./svg.mjs";
import { wash } from "./wash.mjs";

export const COLOURS = {
  "hem-dark": "#2b1f5c",
  hem: "#46358a",
  "hem-light": "#9c8fc4",
  "eos-deep": "#b5477e",
  eos: "#db86ae",
  "eos-light": "#f0c3d7",
  rbc: "#d2415a",
};
const INK2 = "#55595c", RULE = "#c9cccc", WHITE = "#ffffff";
const U = 20; // SVG units per mm
const ITER = Number(process.env.ART_ITER || 40);

// ---------- the tissue model (shared by every size) ----------
const rand = fork("specimen-model");
const { fbm } = makeNoise(rand);
const { sin, exp, abs, hypot, max, min, cos, PI } = Math;
const gauss = (x, mu, s) => exp(-((x - mu) ** 2) / (2 * s * s));
const smooth = (e0, e1, x) => { const t = min(1, max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

const c = (x) => 12 + 1.6 * sin(0.11 * x + 0.7) + 0.9 * sin(0.27 * x + 2.1);
const w = (x) => 10 + 2 * fbm(0.05 * x, 3.1);
const bump = (x) => 1.4 * (gauss(x, 38, 2.2) + gauss(x, 55, 2.2));
const top0 = (x) => c(x) - w(x) / 2 + 0.1 * fbm(8 * x, 1.3) + 0.06 * sin(x * 9.5);
const topB = (x) => top0(x) - bump(x);
const bot = (x) => c(x) + w(x) / 2 + 0.15 * fbm(1.5 * x, 7.7);
const mus = (x) => top0(x) + 0.52 * (bot(x) - top0(x)); // the muscularis does not follow the folds
const X0 = 27, X1 = 69;
const CRYPT = 0.34; // mm between crypt lumens at low power: stylised, so they resolve at display size

function depth(x, y) {
  const t = topB(x), m = mus(x), b = bot(x);
  return y < m ? (0.52 * (y - t)) / (m - t) : 0.52 + (0.48 * (y - m)) / (b - m);
}
const yAtDepth = (x, d) => {
  const t = topB(x), m = mus(x), b = bot(x);
  return d < 0.52 ? t + (d / 0.52) * (m - t) : m + ((d - 0.52) / 0.48) * (b - m);
};

// Inside the outline, with superellipse-rounded, slightly frayed ends.
function inside(x, y) {
  const t = topB(x), b = bot(x);
  if (y < t || y > b) return false;
  const mid = (t + b) / 2, half = (b - t) / 2;
  const v = abs(y - mid) / half;
  const xl = X0 + 0.12 * fbm(3, y * 4), xr = X1 + 0.12 * fbm(9, y * 4);
  const R = min(half, 3);
  if (x < xl || x > xr) return false;
  const e = min(x - xl, xr - x);
  if (e >= R) return true;
  const u = (R - e) / R;
  return u ** 3 + v ** 3 <= 1;
}

// Vessels, fat lobule, lymphoid aggregates, fold, tear: placed once.
const vessels = [];
for (let i = 0; vessels.length < 16 && i < 400; i++) {
  const x = 28.5 + rand() * 39;
  const d = 0.32 + rand() * 0.17;
  const y = yAtDepth(x, d);
  const r = 0.08 + rand() ** 1.6 * 0.36;
  if (vessels.some((v) => hypot(v.x - x, v.y - y) < v.r + r + 0.5)) continue;
  if (abs(x - 44) < 2.2) continue; // keep the fat lobule clear
  vessels.push({
    x, y, r,
    ax: 1 + rand() * 1.6, // cut obliquely: stretched along its axis
    rot: (rand() - 0.5) * 1.2,
    wall: 0.03 + r * 0.08,
    h: [2, 3, 5].map((k) => ({ k, a: (rand() - 0.5) * (k === 2 ? 1.1 : 0.6), p: rand() * 2 * PI })),
    blood: rand() < 0.8,
  });
}
const vesselR = (v, a) => v.r * (1 + v.h.reduce((s, q) => s + q.a * sin(q.k * a + q.p), 0) * 0.5);

const fat = { x: 44, y: yAtDepth(44, 0.43), rx: 0.8, ry: 0.5 };
const fatCells = [];
for (let i = 0; i < 60; i++) {
  const a = rand() * 2 * PI, rr = Math.sqrt(rand()) * 1.15;
  fatCells.push([fat.x + cos(a) * fat.rx * rr, fat.y + sin(a) * fat.ry * rr]);
}
const lymph = [
  { x: 33, s: 0.35 },
  { x: 61, s: 0.5 },
].map((l) => ({ ...l, y: yAtDepth(l.x, 0.255) }));
// Fold: a 0.4 mm band crossing the section at about 70 degrees near x = 47 (right of the source).
const FOLD = { x: 47.6, y: 12, a: (-70 * PI) / 180 };
const foldDist = (x, y) => abs((x - FOLD.x) * sin(FOLD.a) - (y - FOLD.y) * cos(FOLD.a));
// Tear: a lens-shaped split, 0.15 x 3 mm, starting 0.5 mm in from the serosa near x = 64.
const tear = (() => {
  const x = 64, y1 = bot(64) - 0.5;
  return { x, y1, y0: y1 - 3 };
})();

// Returns densities H (nuclei), E (eosin), R (red cells) and Hc, how dark the nuclei stain there.
function model(x, y) {
  if (!inside(x, y)) return null;
  const d = depth(x, y);
  const along = x, across = y - topB(x);
  let H = 0, E = 0, R = 0, Hc = 0.7;
  if (d < 0.27) {
    // Mucosa: crowded nuclei; crypts give it a grain that runs down from the surface.
    const grain = fbm(along * 7, across * 0.7);
    // Crypts at low power: pale lumens every CRYPT mm, running down from the surface.
    const band = 0.5 + 0.5 * cos((2 * PI * (along + 0.08 * fbm(across * 2, along * 0.5))) / CRYPT);
    H = (0.42 + 0.2 * fbm(3 * x, 3 * y) + 0.2 * grain) * (0.7 + 0.4 * band);
    Hc = 0.68 + 0.3 * fbm(2 * x, 2 * y) + 0.15 * grain;
    E = (0.42 + 0.12 * fbm(5 * x, 5 * y)) * (0.7 + 0.4 * band);
    // The surface epithelium is denser, the base of the crypts paler.
    H += 0.2 * (1 - smooth(0, 0.025, d)) - 0.1 * smooth(0.19, 0.27, d);
  } else if (d < 0.29 + 0.006 * fbm(x * 3, 1.7)) {
    E = 0.8 + 0.15 * fbm(x * 4, y * 4); H = 0.1; Hc = 0.8;
  } else if (d < 0.52) {
    const wisp = fbm(along * 0.9, across * 7);
    E = 0.27 + 0.45 * max(0, wisp) + 0.1 * fbm(4 * x, 4 * y);
    H = 0.05; Hc = 0.65;
  } else if (d < 0.74) {
    // Inner circular muscle: fibres along the surface, in bundles split by thin pale clefts.
    E = 0.62 + 0.36 * fbm(along * 0.5, across * 3.2);
    if (abs(fbm(along * 0.22, across * 4.5)) < 0.06) E *= 0.25;
    H = 0.07; Hc = 0.85;
  } else if (d < 0.75 + 0.012 * fbm(x * 2, 4.4)) {
    E = 0.3 + 0.2 * fbm(x * 3, y * 3); H = 0.04;
  } else if (d < 0.96) {
    // Outer longitudinal muscle, cut across: blotchy bundles.
    E = 0.6 + 0.3 * fbm(2.2 * x, 2.6 * y);
    if (abs(fbm(2 * x, 2 * y)) < 0.05) E *= 0.25;
    H = 0.08; Hc = 0.85;
  } else {
    E = 0.45 + 0.15 * fbm(6 * x, 6 * y); H = 0.08; Hc = 0.7;
  }
  for (const l of lymph) {
    const g = exp(-(hypot(x - l.x, (y - l.y) * 1.3) ** 2) / (2 * l.s * l.s));
    H = H * (1 - g) + 0.95 * g;
    Hc = Hc * (1 - g) + 0.95 * g;
    E *= 1 - 0.7 * g;
  }
  for (const v of vessels) {
    const dx = x - v.x, dy = y - v.y;
    if (abs(dx) > v.r * 3 || abs(dy) > v.r * 3) continue;
    const u = (dx * cos(v.rot) + dy * sin(v.rot)) / v.ax, t = -dx * sin(v.rot) + dy * cos(v.rot);
    const rr = hypot(u, t);
    const edge = vesselR(v, Math.atan2(t, u));
    if (rr < edge) {
      H = 0; E = 0.08; R = v.blood ? max(0, 0.75 + 1.2 * fbm(x * 9, y * 9)) : 0;
    } else if (rr < edge + v.wall) {
      E = 0.9; R = 0; H = 0.2; Hc = 0.8;
    }
  }
  const fq = ((x - fat.x) / fat.rx) ** 2 + ((y - fat.y) / fat.ry) ** 2;
  if (fq < 1 + 0.15 * fbm(x * 3, y * 3)) {
    let d1 = Infinity, d2 = Infinity;
    for (const [px, py] of fatCells) {
      const dd = hypot(x - px, y - py);
      if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd;
    }
    H = 0;
    E = d2 - d1 < 0.035 ? 0.55 : 0.03;
  }
  const fd = foldDist(x, y) - 0.05 * fbm(y * 1.5, 2.2);
  if (fd < 0.16 + 0.06 * fbm(y * 2, 5.5)) { H = min(1, H * 1.7); E = min(1, E * 1.7); Hc = min(1, Hc * 1.2); }
  if (y > tear.y0 && y < tear.y1) {
    const t = (y - tear.y0) / (tear.y1 - tear.y0);
    const halfW = 0.075 * sin(PI * t);
    const cx = tear.x + 0.25 * sin(t * 2.2) + 0.03 * fbm(y * 8, 1);
    if (abs(x - cx) < halfW) return { H: 0, E: 0, R: 0, Hc: 0 };
  }
  const stain = 0.85 + 0.15 * fbm(0.8 * x, 0.8 * y);
  const clamp = (v) => min(1, max(0, v * stain));
  return { H: clamp(H), E: clamp(E), R: min(1, max(0, R)), Hc: min(1, max(0, Hc)) };
}

// ---------- drawing ----------
const BOX = { x0: 25.5, x1: 70.5, y0: 1, y1: 24 };

function shade(channel, tone) {
  if (channel === "R") return COLOURS.rbc;
  const [l, m, d] = channel === "H" ? ["hem-light", "hem", "hem-dark"] : ["eos-light", "eos", "eos-deep"];
  return COLOURS[tone < 0.35 ? l : tone < 0.7 ? m : d];
}

export async function buildSpecimen({ width, pitch, rMin, rMax }) {
  const pxPerMm = width / 75; // display px per mm
  const unitPerPx = 1500 / width;
  const RP = 4.5; // raster px between dots of the densest channel
  const rpm = RP / (pitch.E / pxPerMm); // raster px per mm
  const W = Math.round((BOX.x1 - BOX.x0) * rpm), Hh = Math.round((BOX.y1 - BOX.y0) * rpm);
  const ch = { H: new Float32Array(W * Hh), E: new Float32Array(W * Hh), R: new Float32Array(W * Hh), Hc: new Float32Array(W * Hh) };
  const mask = new Uint8Array(W * Hh);
  for (let j = 0; j < Hh; j++) {
    const y = BOX.y0 + (j + 0.5) / rpm;
    for (let i = 0; i < W; i++) {
      const x = BOX.x0 + (i + 0.5) / rpm;
      const m = model(x, y);
      if (!m) continue;
      const k = j * W + i;
      mask[k] = 1;
      ch.H[k] = m.H; ch.E[k] = m.E; ch.R[k] = m.R; ch.Hc[k] = m.Hc;
    }
  }
  const rand = fork(`specimen-${width}`);
  const dots = [];
  const counts = {};
  for (const name of ["E", "R", "H"]) {
    // Nuclei are only lightly relaxed: real nuclei clump; an even lattice reads as polka dots.
    const { points, N } = stipple(ch[name], W, Hh, (RP * pitch[name]) / pitch.E, rand, name === "H" ? Math.min(ITER, 2) : ITER);
    counts[name] = { N, n: points.length };
    for (const p of points) {
      const xmm = BOX.x0 + p.x / rpm, ymm = BOX.y0 + p.y / rpm;
      const mi = min(Hh - 1, p.y | 0) * W + min(W - 1, p.x | 0);
      // Nuclei: size and shade follow how dark they stain, not how crowded they are.
      const tone = name === "H" ? ch.Hc[mi] || p.tone : p.tone;
      const t = Math.min(1, Math.max(0, ((name === "H" ? p.tone : tone) - 0.2) / 0.75));
      const rpx = name === "R" ? 0.8 : rMin + (rMax - rMin) * Math.sqrt(t);
      const dot = { x: xmm * U, y: ymm * U, r: rpx * unitPerPx, c: shade(name, tone), ch: name, inMask: mask[mi] || nearMask(mask, W, Hh, p.x, p.y) };
      // Mucosal nuclei are columnar: elongated down the crypts, across the surface (about 1.6x long).
      // Stromal and inner-muscle nuclei are spindles along the fibres; the outer muscle is cut across.
      const dd = name === "H" ? depth(xmm, ymm) : 1;
      if (dd < 0.25 || (dd > 0.29 && dd < 0.74)) {
        const sl = (topB(xmm + 0.02) - topB(xmm - 0.02)) / 0.04;
        const a = (dd < 0.25 ? Math.atan2(1, -sl) : Math.atan2(sl, 1)) + (rand() - 0.5) * 0.5;
        const len = dot.r * (dd < 0.25 ? 0.9 + 0.5 * rand() : 1.6 + 0.8 * rand());
        dot.x -= (Math.cos(a) * len) / 2; dot.y -= (Math.sin(a) * len) / 2;
        dot.ex = Math.cos(a) * len; dot.ey = Math.sin(a) * len;
      }
      dots.push(dot);
    }
  }
  const order = { E: 0, R: 1, H: 2 };
  dots.sort((a, b) => order[a.ch] - order[b.ch]);

  // Glass, frost, coverslip.
  const o = 0.7;
  const glass = `M${20 + o} ${o}H${1480 - o}L${1500 - o} ${20 + o}V${480 - o}L${1480 - o} ${500 - o}H${20 + o}L${o} ${480 - o}V${20 + o}Z`;
  const b = 3 + o;
  const bevel = `M${20 + b * 0.6} ${b}H${1480 - b * 0.6}L${1500 - b} ${20 + b * 0.6}V${480 - b * 0.6}L${1480 - b * 0.6} ${500 - b}H${20 + b * 0.6}L${b} ${480 - b * 0.6}V${20 + b * 0.6}Z`;
  const tile = 120; // units
  const frost = tileDots(tile, 3.2 * unitPerPx, fork(`frost-${width}`)).map(([x, y]) => ({ x, y }));
  const frostR = 0.45 * unitPerPx;
  // The stain itself: a continuous field under the dots, at about 1.5x display resolution.
  const w = await wash(ch, W, Hh, Math.round(Math.min(1000, (BOX.x1 - BOX.x0) * pxPerMm * 1.5)), { mask });
  const under = `<image href="${w.uri}" x="${BOX.x0 * U}" y="${BOX.y0 * U}" width="${(BOX.x1 - BOX.x0) * U}" height="${(BOX.y1 - BOX.y0) * U}" preserveAspectRatio="none"/>`;
  const body = [
    `<defs><pattern id="f" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse"><path fill="none" stroke="${INK2}" stroke-width="${fmt(2 * frostR, 100)}" stroke-linecap="round" d="${pathData(frost)}"/></pattern>`,
    `<clipPath id="g"><path d="${glass}"/></clipPath></defs>`,
    `<rect x="0" y="0" width="400" height="500" fill="url(#f)" clip-path="url(#g)"/>`,
    `<path d="M400 ${o}V${500 - o}" stroke="${INK2}" stroke-width="1"/>`,
    `<rect x="450" y="10" width="1000" height="480" fill="none" stroke="${RULE}" stroke-width="1"/>`,
    `<path d="M451.5 488.5V11.5H1448.5" fill="none" stroke="${WHITE}" stroke-width="1"/>`,
    under,
    dotPaths(dots),
    `<path d="${bevel}" fill="none" stroke="${RULE}" stroke-width="1"/>`,
    `<path d="${glass}" fill="none" stroke="${INK2}" stroke-width="1.25"/>`,
  ].join("\n");
  const svg = svgRoot(1500, 500, width, (width * 500) / 1500, body);
  return { svg, dots, counts };
}

function nearMask(mask, W, H, x, y) {
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) {
    const xx = (x | 0) + i, yy = (y | 0) + j;
    if (xx >= 0 && yy >= 0 && xx < W && yy < H && mask[yy * W + xx]) return 1;
  }
  return 0;
}

export function sourceRect() {
  const x = 47.0;
  return { x: +(x - 0.2).toFixed(3), y: +(topB(x) - 0.015).toFixed(3), size: 0.4 };
}

export { model, topB, bot };

// The same section unstained, in one ink: paper dots for the dark beat behind "Automation that
// raises the standard." (the slide before the stain). Cropped to the middle of the section.
export function buildUnstained({ width, pitch, rMin, rMax }) {
  const B = { x0: 29, x1: 67, y0: 2, y1: 23 };
  const pxPerMm = width / (B.x1 - B.x0), RP = 4.5, rpm = RP / (pitch / pxPerMm);
  const W = Math.round((B.x1 - B.x0) * rpm), Hh = Math.round((B.y1 - B.y0) * rpm);
  const rho = new Float32Array(W * Hh);
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    const m = model(B.x0 + (i + 0.5) / rpm, B.y0 + (j + 0.5) / rpm);
    if (m) rho[j * W + i] = min(1, 0.15 + 0.55 * m.E + 0.6 * m.H);
  }
  const { points, N } = stipple(rho, W, Hh, RP, fork(`unstained-${width}`), ITER);
  const unit = 1500 / width; // viewBox 1500 wide
  const dots = points.map((p) => ({ x: (p.x / W) * 1500, y: (p.y / W) * 1500, r: (rMin + (rMax - rMin) * Math.sqrt(p.tone)) * unit, c: "#f3f4f3" }));
  const h = (Hh / W) * 1500;
  return { svg: svgRoot(1500, fmt(h), width, (width * h) / 1500, dotPaths(dots, { buckets: 3 })), counts: { P: { N, n: points.length } }, dots, h };
}
