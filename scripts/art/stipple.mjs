// Weighted Voronoi stippling (Secord 2002): Lloyd relaxation weighted by a density raster.
// rho: Float32Array in [0, 1], W x H. pitch: dot spacing in raster px where rho is 1.
export function stipple(rho, W, H, pitch, rand, iterations = 40) {
  let total = 0, max = 0;
  for (let i = 0; i < rho.length; i++) { total += rho[i]; if (rho[i] > max) max = rho[i]; }
  const N = Math.round(total / (pitch * pitch));
  if (!N || !max) return { points: [], N: 0 };

  const seed = () => {
    for (;;) {
      const x = rand() * W, y = rand() * H;
      if (rand() * max < rho[(y | 0) * W + (x | 0)]) return [x, y];
    }
  };
  const px = new Float64Array(N), py = new Float64Array(N);
  for (let k = 0; k < N; k++) [px[k], py[k]] = seed();

  const cell = 2 * pitch;
  const gw = Math.ceil(W / cell), gh = Math.ceil(H / cell);
  const head = new Int32Array(gw * gh), next = new Int32Array(N);
  const sx = new Float64Array(N), sy = new Float64Array(N), sm = new Float64Array(N);

  for (let it = 0; it < iterations; it++) {
    head.fill(-1);
    for (let k = 0; k < N; k++) {
      const c = Math.min(gh - 1, (py[k] / cell) | 0) * gw + Math.min(gw - 1, (px[k] / cell) | 0);
      next[k] = head[c];
      head[c] = k;
    }
    sx.fill(0); sy.fill(0); sm.fill(0);
    for (let y = 0; y < H; y++) {
      const cy = Math.min(gh - 1, (y / cell) | 0), fy = y + 0.5;
      for (let x = 0; x < W; x++) {
        const r = rho[y * W + x];
        if (r <= 0.02) continue;
        const cx = Math.min(gw - 1, (x / cell) | 0), fx = x + 0.5;
        let best = -1, bd = Infinity;
        for (let ring = 1; best < 0 && ring < Math.max(gw, gh); ring++) {
          for (let j = Math.max(0, cy - ring); j <= Math.min(gh - 1, cy + ring); j++) {
            for (let i = Math.max(0, cx - ring); i <= Math.min(gw - 1, cx + ring); i++) {
              for (let k = head[j * gw + i]; k >= 0; k = next[k]) {
                const dx = px[k] - fx, dy = py[k] - fy, d = dx * dx + dy * dy;
                if (d < bd) { bd = d; best = k; }
              }
            }
          }
        }
        sx[best] += r * fx; sy[best] += r * fy; sm[best] += r;
      }
    }
    for (let k = 0; k < N; k++) {
      if (sm[k] > 0) { px[k] = sx[k] / sm[k]; py[k] = sy[k] / sm[k]; }
      else [px[k], py[k]] = seed();
    }
  }

  const points = [];
  for (let k = 0; k < N; k++) {
    const x = px[k], y = py[k];
    points.push({ x, y, tone: rho[Math.min(H - 1, y | 0) * W + Math.min(W - 1, x | 0)] });
  }
  return { points, N };
}

// Blue-noise dots that tile seamlessly (dart throwing with wrap-around distance), for uniform fills.
export function tileDots(size, spacing, rand) {
  const pts = [], cell = spacing / Math.SQRT2, g = Math.ceil(size / cell);
  const grid = new Int32Array(g * g).fill(-1);
  for (let tries = 0, miss = 0; miss < 4000 && tries < 1e6; tries++) {
    const x = rand() * size, y = rand() * size;
    const gx = (x / cell) | 0, gy = (y / cell) | 0;
    let ok = true;
    for (let j = -2; j <= 2 && ok; j++) for (let i = -2; i <= 2 && ok; i++) {
      const k = grid[((gy + j + g) % g) * g + ((gx + i + g) % g)];
      if (k < 0) continue;
      let dx = Math.abs(pts[k][0] - x), dy = Math.abs(pts[k][1] - y);
      dx = Math.min(dx, size - dx); dy = Math.min(dy, size - dy);
      if (dx * dx + dy * dy < spacing * spacing) ok = false;
    }
    if (!ok) { miss++; continue; }
    miss = 0;
    grid[gy * g + gx] = pts.length;
    pts.push([x, y]);
  }
  return pts;
}
