"use client";

import { useEffect, useRef } from "react";

// A drawing of a stained tissue section on a glass slide, built from dots.
// It is an illustration made in code, not a photograph or a scan.

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Dot = { x: number; y: number; r: number; c: string; a: number };

function build(w: number, h: number): Dot[] {
  const rand = rng(20261202);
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
    return { x: cx + Math.cos(ang) * rx * d, y: cy + Math.sin(ang) * ry * d, r: h * (0.025 + rand() * 0.07) };
  });

  const dots: Dot[] = [];
  const count = Math.round(Math.min(15000, (w * h) / 26));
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
        ? { x, y, r: 0.7 + rand() * 1.15, c: "74,45,122", a: 0.5 + rand() * 0.5 }
        : { x, y, r: 1.3 + rand() * 2.4, c: "201,132,170", a: 0.1 + rand() * 0.2 },
    );
  }
  // Laid down from left to right, the way the drawing appears.
  dots.sort((p, q) => p.x - q.x);
  return dots;
}

export default function SlideArt() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastW = 0;

    const run = (animate: boolean) => {
      cancelAnimationFrame(raf);
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, box.width, box.height);
      const dots = build(box.width, box.height);

      const draw = (from: number, to: number) => {
        for (let i = from; i < to; i++) {
          const d = dots[i];
          ctx.fillStyle = `rgba(${d.c},${d.a})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      if (!animate) {
        draw(0, dots.length);
        return;
      }
      const start = performance.now();
      const length = 2400;
      let done = 0;
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / length));
        const eased = 1 - Math.pow(1 - t, 3);
        const upto = Math.round(eased * dots.length);
        draw(done, upto);
        done = upto;
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    run(!still);
    lastW = canvas.getBoundingClientRect().width;
    const ro = new ResizeObserver(() => {
      const w = canvas.getBoundingClientRect().width;
      if (Math.abs(w - lastW) < 2) return;
      lastW = w;
      run(false);
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Illustration of a stained tissue section on a glass microscope slide"
      className="flex aspect-[4/3] sm:aspect-[3/1] overflow-hidden rounded-[1.75rem] border border-ink/25 bg-white/60 shadow-[0_30px_60px_-30px_rgba(74,45,122,0.35)]"
    >
      <div className="hidden sm:flex w-[17%] shrink-0 flex-col justify-between border-r border-ink/15 bg-tint/70 p-4 lg:p-6 font-semibold text-[0.6875rem] lg:text-xs leading-relaxed text-ink-2">
        <span>
          KASKARAA
          <br />
          INSTRUMENTS
        </span>
        <span>
          H&amp;E
          <br />
          4 &micro;m
        </span>
      </div>
      <canvas ref={ref} className="h-full w-full min-w-0 flex-1" />
    </div>
  );
}
