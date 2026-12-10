// The detail plate: a 0.4 x 0.4 mm field of colonic mucosa at cell level, from the source
// rectangle on the slide (spec 4.3). Crypts cut along their length: a palisade of nuclei along
// each wall, pale goblet vacuoles on the luminal side, a clear lumen down the centre, mouths
// opening into the surface epithelium; lamina propria between them with scattered lymphocytes,
// plasma cells and capillaries carrying red cells.
// Model units are micrometres; SVG units are half a micrometre.
// Tissue (cytoplasm, stroma, mucin) is stippled from rasters. Nuclei and red cells are set as
// explicit dots, the way an engraver sets the darkest marks: a nucleus is a short run of
// overlapping dots (a capsule), a lymphocyte one round dot, a red cell a disc with a paler centre.
import { fork } from "./rng.mjs";
import { makeNoise } from "./noise.mjs";
import { stipple } from "./stipple.mjs";
import { dotPaths, svgRoot } from "./svg.mjs";
import { wash } from "./wash.mjs";
import { COLOURS } from "./specimen.mjs";

const ITER = Number(process.env.ART_ITER || 40);
const F = 400; // field, um
const RPU = 4; // raster px per um
const N = F * RPU;
const DISPLAY = 302; // px; the file scales up from here
const rasterPerPx = N / DISPLAY;
const unitPerPx = 800 / DISPLAY;
const U = 2; // SVG units per um
const PITCH = { E: 1.25, H: 1.3 }; // display px
const RADIUS = { E: [0.5, 1.05], H: [0.45, 0.8] };

export async function buildDetail() {
  const rand = fork("detail");
  const { fbm, streak } = makeNoise(rand);
  const { sin, cos, abs, hypot, min, max, PI, floor, sqrt } = Math;
  const H = new Float32Array(N * N), E = new Float32Array(N * N);
  // 0 glass, 1 lamina propria, 2 epithelium, 3 lumen, 4 capillary
  const region = new Uint8Array(N * N);
  const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += rand(); return (s - 3) / 1.22; };
  const ys = (x) => 9 + 4 * sin(x / 37) + 3 * fbm(x / 20, 0.5); // a sliver of glass at most: the plate opens on tissue
  const SURF = 20; // depth of the surface epithelium's basement membrane, um

  // Crypts: centres 85 +/- 12 um apart, 55 +/- 8 um wide, tilted up to about 6 degrees.
  const crypts = [];
  for (let x = 20 + rand() * 15; x < F + 40; x += 85 + gauss() * 12) {
    const oblique = rand() < 0.25;
    crypts.push({
      x,
      tilt: (max(-6, min(6, gauss() * 3)) * PI) / 180,
      hw: (55 + max(-8, min(8, gauss() * 4))) / 2,
      lumen: max(1.2, (3.4 + max(-1.2, min(1.2, gauss()))) / 2), // narrow: a crypt lumen is a slit
      start: oblique ? 60 + rand() * 80 : SURF - 5,
      oblique,
      ph: rand() * 2 * PI,
      len: 295 + rand() * 45, // surface to the rounded base: a test tube, not a stripe
    });
  }
  const axis = (c, y) => c.x + (y - ys(c.x)) * Math.tan(c.tilt) + 2.5 * sin(y / 53 + c.ph);
  const topOf = (c) => ys(c.x) + c.start;
  const baseOf = (c) => ys(c.x) + c.len - c.hw; // centre of the rounded base
  const MM = (x) => 364 + 7 * fbm(x / 70, 2.5); // muscularis mucosae, under the crypt bases

  // ---------- tissue rasters ----------
  for (let j = 0; j < N; j++) {
    const y = (j + 0.5) / RPU;
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / RPU, k = j * N + i;
      const s = ys(x);
      if (y < s) continue;
      // Lamina propria: loose pink stroma with a gentle flow.
      region[k] = 1;
      const a = 0.6 * fbm(x / 60, y / 60);
      H[k] = 0.1 + 0.05 * fbm(x / 9, y / 9); // the cellular haze of the lamina propria
      E[k] = 0.42 + 0.16 * streak((x * cos(a) + y * sin(a)) / 8, (-x * sin(a) + y * cos(a)) / 8) + 0.04 * fbm(x / 5, y / 5);
      // Surface epithelium and its basement membrane.
      if (y < s + SURF) { region[k] = 2; H[k] = 0.03; E[k] = 0.34 + 0.06 * fbm(x / 3, y / 3); }
      else if (y < s + SURF + 0.9) E[k] = 0.7;
      if (y > MM(x)) { region[k] = 5; H[k] = 0.04; E[k] = 0.6 + 0.25 * streak(x / 6, y / 6); continue; }
      for (const c of crypts) {
        const top = topOf(c);
        const base = baseOf(c);
        const dx = abs(x - axis(c, min(y, base))) * cos(c.tilt);
        if (dx > c.hw + 1 || y < top - c.hw - 1 || y > base + c.hw + 1) continue;
        // A rounded cap where an obliquely cut crypt starts below the surface, and a round base.
        const capQ = c.oblique && y < top ? hypot(dx / c.hw, (top - y) / c.hw) : y > base ? hypot(dx / c.hw, (y - base) / c.hw) : dx / c.hw;
        if (capQ > 1 + 1 / c.hw) continue;
        if (capQ > 1) { if (region[k] === 1) E[k] = 0.7; continue; } // basement membrane
        region[k] = 2;
        H[k] = 0.03; E[k] = 0.34 + 0.06 * fbm(x / 3, y / 3);
        const open = (c.oblique ? y > top - c.hw * 0.45 : y > ys(x) - 1) && y < base + c.hw * 0.45;
        const lw = c.lumen + 0.7 * fbm(y / 5, c.x);
        if (open && dx < lw) { region[k] = 3; E[k] = 0.03; H[k] = 0.02; }
        else if (open && dx < lw + 1.5) E[k] = 0.85; // the brush border at the lumen
      }
    }
  }
  const at = (x, y) => (x < 0 || y < 0 || x >= F || y >= F ? 0 : region[floor(y * RPU) * N + floor(x * RPU)]);

  const ellipse = (cx, cy, a, b, ang, fn) => {
    const r = max(a, b);
    const i0 = max(0, floor((cx - r) * RPU)), i1 = min(N - 1, floor((cx + r) * RPU));
    const j0 = max(0, floor((cy - r) * RPU)), j1 = min(N - 1, floor((cy + r) * RPU));
    const ca = cos(ang), sa = sin(ang);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = (i + 0.5) / RPU - cx, y = (j + 0.5) / RPU - cy;
      const u = (x * ca + y * sa) / a, v = (-x * sa + y * ca) / b;
      const q = u * u + v * v;
      if (q <= 1) fn(j * N + i, q, (i + 0.5) / RPU, (j + 0.5) / RPU);
    }
  };

  // ---------- explicit marks ----------
  const marks = []; // { x, y, r, c } in um
  const rbcs = [];
  // A nucleus: a capsule of overlapping dots along its long axis (a = half length, b = half width).
  const nucleus = (cx, cy, a, b, ang, colour) => {
    const run = max(0, a - b), n = max(1, Math.round(run / (b * 0.7)) + 1);
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0 : -run + (2 * run * i) / (n - 1);
      marks.push({ x: cx + cos(ang) * t, y: cy + sin(ang) * t, r: b, c: colour });
    }
  };
  const nucColour = () => (rand() < 0.5 ? COLOURS["hem-dark"] : COLOURS.hem);

  // A row of columnar cells along a wall: p(t) on the basement membrane, n(t) the inward normal.
  const cellRow = (len, p) => {
    let sinceGoblet = 0;
    for (let t = rand() * 5; t < len; t += 5.5 + max(-0.8, min(0.8, gauss() * 0.5))) {
      const { x, y, nx, ny } = p(t);
      if (x < -6 || x > F + 6 || y > F + 6) continue;
      const ang = Math.atan2(ny, nx) + gauss() * 0.2;
      const goblet = sinceGoblet >= 2 || (sinceGoblet === 1 && rand() < 0.6); // every 2nd or 3rd cell
      sinceGoblet = goblet ? 0 : sinceGoblet + 1;
      const s = 0.85 + rand() * 0.3;
      if (goblet) {
        // Mucin vacuole, 7 um along the wall by 11 um across it, on the luminal side.
        const d = 5 + 4.5 + 5.5 + gauss() * 0.6;
        const gx = x + nx * d, gy = y + ny * d;
        ellipse(gx, gy, 5.5 * s, 3.5 * s, ang, (k, q, px, py) => {
          if (region[k] !== 2) return;
          if (q > 0.6) { E[k] = 0.8; H[k] = 0; return; } // the thin cell border
          H[k] = max(0, 0.07 + 0.06 * fbm(px / 1.6, py / 1.6)); E[k] = 0;
        });
        // Its nucleus is squashed to the base, 7 x 2 um.
        nucleus(x + nx * 3.8, y + ny * 3.8, 3.5 * s, 1.0, ang, COLOURS["hem-dark"]);
      } else {
        if (rand() < 0.12) continue; // nucleus out of the plane of section
        const j = 5 + gauss() * 1.3; // about 5 um in from the membrane, not a ruled line
        const tx = -ny * gauss() * 0.6, ty = nx * gauss() * 0.6;
        nucleus(x + nx * j + tx, y + ny * j + ty, 4.5 * s, 1.85 * (0.85 + rand() * 0.35), ang, nucColour());
      }
    }
  };
  // Surface lining: membrane SURF um under the surface, cells facing up.
  cellRow(F + 20, (t) => {
    const x = t - 10, s = ys(x), s2 = ys(x + 1);
    const l = hypot(1, s2 - s);
    return { x, y: s + SURF, nx: (s2 - s) / l, ny: -1 / l };
  });
  // Crypt walls, both sides; nuclei inside a crypt mouth are left out where it opens.
  for (const c of crypts) {
    const top = topOf(c), base = baseOf(c);
    const bx = axis(c, base);
    cellRow(PI * c.hw, (t) => {
      const th = t / c.hw;
      return { x: bx + c.hw * cos(th), y: base + c.hw * sin(th), nx: -cos(th), ny: -sin(th) };
    });
    // An obliquely cut crypt starts below the surface with a round top, like its base.
    if (c.oblique) {
      const tx = axis(c, top);
      cellRow(PI * c.hw, (t) => {
        const th = PI + t / c.hw;
        return { x: tx + c.hw * cos(th), y: top + c.hw * sin(th), nx: -cos(th), ny: -sin(th) };
      });
    }
    for (const side of [-1, 1]) {
      cellRow(base - top, (t) => {
        const y = top + t;
        const x = axis(c, y) + (side * c.hw) / cos(c.tilt);
        return { x, y, nx: -side * cos(c.tilt), ny: side * sin(c.tilt) };
      });
    }
  }
  // Drop marks that fell into a lumen or onto glass, or into the surface over a crypt mouth.
  for (let i = marks.length - 1; i >= 0; i--) {
    const r = at(marks[i].x, marks[i].y);
    if (r === 3 || (r === 0 && marks[i].y < F)) marks.splice(i, 1);
  }

  // Capillaries: meandering 7 um channels in the lamina propria, red cells along them every 7 um.
  const caps = 3 + (rand() < 0.5 ? 1 : 0);
  const order = crypts.map((_, i) => i).filter((i) => i < crypts.length - 1 && crypts[i].x < F - 20);
  for (let n = 0; n < caps; n++) {
    const a0 = crypts[order[(n * 2 + 1) % order.length]], b0 = crypts[order[(n * 2 + 1) % order.length] + 1];
    let x = (a0.x + a0.hw + b0.x - b0.hw) / 2, y = ys(x) + SURF + 20 + rand() * 140;
    let a = PI / 2 + (rand() - 0.5) * 0.6;
    const steps = 10 + floor(rand() * 14);
    for (let step = 0; step < steps; step++) {
      a += (rand() - 0.5) * 0.4;
      const nx = x + cos(a) * 7, ny = y + sin(a) * 7;
      let ok = true;
      ellipse(nx, ny, 5, 5, 0, (k) => { if (region[k] !== 1 && region[k] !== 4) ok = false; });
      if (!ok) { a += (rand() < 0.5 ? -1 : 1) * PI / 4; continue; }
      x = nx; y = ny;
      if (y > F + 4 || x < -4 || x > F + 4) break;
      ellipse(x, y, 4.4, 4.4, 0, (k, q) => { if (region[k] === 1 || region[k] === 4) { region[k] = 4; E[k] = q > 0.62 ? 0.9 : 0.02; H[k] = 0; } });
      if (rand() < 0.8) rbcs.push({ x: x + gauss() * 0.4, y: y + gauss() * 0.4 });
    }
  }

  // Free cells in the lamina propria: about one per 300 um^2, never inside crypts or vessels.
  let lp = 0;
  for (let k = 0; k < N * N; k++) if (region[k] === 1) lp++;
  const cells = Math.round(lp / (RPU * RPU) / 220);
  const free = [];
  for (let n = 0, tries = 0; n < cells && tries < cells * 40; tries++) {
    const x = rand() * F, y = rand() * F;
    if (at(x, y) !== 1) continue;
    let clear = true;
    ellipse(x, y, 4.5, 4.5, 0, (k) => { if (region[k] !== 1) clear = false; });
    if (!clear || free.some((f) => hypot(f.x - x, f.y - y) < 7)) continue;
    free.push({ x, y });
    n++;
    if (rand() < 0.7) {
      // Lymphocyte: a single round, dark nucleus.
      marks.push({ x, y, r: 2.0 + rand() * 0.6, c: COLOURS["hem-dark"] });
    } else {
      // Plasma cell: an eccentric nucleus in a pink crescent of cytoplasm.
      const ang = rand() * 2 * PI;
      ellipse(x, y, 4.2, 3.2, ang, (k) => { if (region[k] === 1) E[k] = 0.75; });
      marks.push({ x: x + cos(ang) * 1.5, y: y + sin(ang) * 1.5, r: 2.2, c: COLOURS.hem });
    }
  }

  // ---------- stipple and write ----------
  const shade = (ch, t) => ch === "H"
    ? COLOURS[t < 0.35 ? "hem-light" : t < 0.7 ? "hem" : "hem-dark"]
    : COLOURS[t < 0.35 ? "eos-light" : t < 0.7 ? "eos" : "eos-deep"];
  const dots = [], counts = {};
  const srand = fork("detail-stipple");
  for (const [name, ch] of [["E", E], ["H", H]]) {
    const { points, N: n } = stipple(ch, N, N, PITCH[name] * rasterPerPx, srand, name === "E" ? ITER : min(ITER, 12));
    counts[name] = { N: n, n: points.length };
    const [r0, r1] = RADIUS[name];
    for (const p of points) {
      dots.push({ x: (p.x / N) * 800, y: (p.y / N) * 800, r: (r0 + (r1 - r0) * sqrt(p.tone)) * unitPerPx, c: shade(name, p.tone) });
    }
  }
  // Red cells (solid disc, paler centre), then nuclei on top.
  const solid = [];
  for (const b of rbcs) solid.push({ x: b.x * U, y: b.y * U, r: 3.4 * U, c: COLOURS.rbc });
  for (const b of rbcs) solid.push({ x: b.x * U, y: b.y * U, r: 0.9 * U, c: COLOURS.eos });
  for (const m of marks) solid.push({ x: m.x * U, y: m.y * U, r: m.r * U, c: m.c });
  const inField = solid.filter((d) => d.x >= 0 && d.x <= 800 && d.y >= 0 && d.y <= 800);
  const w = await wash({ E, H }, N, N, 640);
  const under = `<rect width="800" height="800" fill="#ffffff"/>\n<image href="${w.uri}" width="800" height="800" preserveAspectRatio="none"/>\n`;
  const svg = svgRoot(800, 800, DISPLAY, DISPLAY, under + dotPaths(dots) + "\n" + dotPaths(inField));
  return { svg, dots: dots.concat(inField), counts };
}
