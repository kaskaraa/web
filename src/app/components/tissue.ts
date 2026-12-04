// A stained tissue section drawn from dots: hematoxylin nuclei and eosin cytoplasm.
// It is an illustration made in code, not a photograph or a scan, and it is the same every time.

export const HEMATOXYLIN = "74,45,122"; // #4a2d7a
export const EOSIN = "201,132,170"; // #c984aa

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Dot = { x: number; y: number; r: number; c: string; a: number };

// `w` and `h` are the drawing size; `scale` grows the dots for large textures.
export function buildTissue(w: number, h: number, scale = 1, seed = 20261202, lumen = 1): Dot[] {
  const rand = rng(seed);
  const cx = w * 0.5;
  const cy = h * 0.5;
  const rx = w * 0.4;
  const ry = h * 0.36;

  // An irregular outline: a few harmonics around an ellipse.
  const harm = [2, 3, 5, 7, 11].map((k) => ({ k, amp: (rand() * 0.16) / Math.sqrt(k), ph: rand() * Math.PI * 2 }));
  const edge = (ang: number) => 1 + harm.reduce((s, m) => s + m.amp * Math.sin(m.k * ang + m.ph), 0);

  // Open spaces in the tissue, each ringed by denser cells.
  const lumens = Array.from({ length: 26 }, () => {
    const ang = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * 0.82;
    return { x: cx + Math.cos(ang) * rx * d, y: cy + Math.sin(ang) * ry * d, r: h * (0.025 + rand() * 0.07) * lumen };
  });

  const dots: Dot[] = [];
  const count = Math.round(Math.min(15000 * scale, (w * h) / (26 * scale * scale)));
  let guard = 0;
  while (dots.length < count && guard++ < count * 8) {
    const x = cx + (rand() * 2 - 1) * rx * 1.25;
    const y = cy + (rand() * 2 - 1) * ry * 1.25;
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    const dist = Math.hypot(dx, dy);
    const lim = edge(Math.atan2(dy, dx));
    if (dist > lim) continue;

    let near = Infinity;
    for (const l of lumens) {
      const q = Math.hypot(x - l.x, y - l.y) / l.r;
      if (q < near) near = q;
    }
    if (near < 1) continue; // inside an open space
    const ring = near < 1.45; // the dense band around it
    const rim = dist > lim * 0.93;
    if (!ring && !rim && rand() < 0.42) continue;

    const nucleus = ring || rim ? rand() < 0.8 : rand() < 0.34;
    dots.push(
      nucleus
        ? { x, y, r: (0.7 + rand() * 1.15) * scale, c: HEMATOXYLIN, a: 0.5 + rand() * 0.5 }
        : { x, y, r: (1.3 + rand() * 2.4) * scale, c: EOSIN, a: 0.1 + rand() * 0.2 },
    );
  }
  // Laid down from left to right, the way the drawing appears.
  dots.sort((p, q) => p.x - q.x);
  return dots;
}

export function drawDots(ctx: CanvasRenderingContext2D, dots: Dot[], from = 0, to = dots.length) {
  for (let i = from; i < to; i++) {
    const d = dots[i];
    ctx.fillStyle = `rgba(${d.c},${d.a})`;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The outline of the tissue, for the solid core inside the wax block. Points in -1..1.
export function tissueOutline(points = 96, seed = 20261202): [number, number][] {
  const rand = rng(seed);
  const harm = [2, 3, 5, 7, 11].map((k) => ({ k, amp: (rand() * 0.16) / Math.sqrt(k), ph: rand() * Math.PI * 2 }));
  const edge = (ang: number) => 1 + harm.reduce((s, m) => s + m.amp * Math.sin(m.k * ang + m.ph), 0);
  return Array.from({ length: points }, (_, i) => {
    const ang = (i / points) * Math.PI * 2;
    const e = edge(ang);
    return [Math.cos(ang) * e, Math.sin(ang) * e];
  });
}
