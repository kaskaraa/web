// Dots as zero-length round-cap strokes, bucketed by colour and radius. Coordinates are written
// as relative moves in tenths of a unit, so the files compress well.
export function dotPaths(dots, { buckets = 4 } = {}) {
  // dots: { x, y, r, c } in SVG units; r is quantised into `buckets` steps per colour.
  const byColour = new Map();
  for (const d of dots) {
    if (!byColour.has(d.c)) byColour.set(d.c, []);
    byColour.get(d.c).push(d);
  }
  const out = [];
  for (const [c, list] of byColour) {
    let lo = Infinity, hi = -Infinity;
    for (const d of list) { lo = Math.min(lo, d.r); hi = Math.max(hi, d.r); }
    const groups = Array.from({ length: buckets }, () => []);
    for (const d of list) {
      const b = hi > lo ? Math.min(buckets - 1, Math.floor(((d.r - lo) / (hi - lo)) * buckets)) : 0;
      groups[b].push(d);
    }
    groups.forEach((g, b) => {
      if (!g.length) return;
      const r = hi > lo ? lo + ((b + 0.5) / buckets) * (hi - lo) : lo;
      out.push(`<path fill="none" stroke="${c}" stroke-width="${fmt(2 * r, 100)}" stroke-linecap="round" d="${pathData(g)}"/>`);
    });
  }
  return out.join("\n");
}

export function pathData(list) {
  // Serpentine row order keeps every move short.
  // A dot may carry a segment (ex, ey): drawn as a short round-capped stroke, an elongated nucleus.
  const pts = list.map((d) => [Math.round(d.x * 10), Math.round(d.y * 10), Math.round((d.ex || 0) * 10), Math.round((d.ey || 0) * 10)]);
  const band = 60; // 6 units
  pts.sort((a, b) => {
    const ra = Math.floor(a[1] / band), rb = Math.floor(b[1] / band);
    return ra - rb || (ra % 2 ? b[0] - a[0] : a[0] - b[0]);
  });
  let s = "", x = 0, y = 0;
  pts.forEach(([px, py, ex, ey], i) => {
    s += i ? `m${num(px - x)}${num(py - y, true)}` : `M${num(px)}${num(py, true)}`;
    s += ex || ey ? `l${num(ex)}${num(ey, true)}` : "h0";
    x = px + ex; y = py + ey;
  });
  return s;
}

// Tenths to the shortest SVG number; `sep` adds a separator where the sign does not.
function num(t, sep) {
  const v = t / 10;
  let s = String(Math.abs(v));
  if (s.startsWith("0.")) s = s.slice(1);
  if (v < 0) return "-" + s;
  return sep ? " " + s : s;
}

export const fmt = (v, p = 10) => String(Math.round(v * p) / p);

export function svgRoot(viewW, viewH, width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewW} ${viewH}" width="${fmt(width)}" height="${fmt(height)}">\n${body}\n</svg>\n`;
}
