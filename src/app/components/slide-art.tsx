"use client";

import { useEffect, useRef, useState } from "react";
import type { Mag, Readout, ScaleBar, Specimen } from "./specimen-scene";

// The hero: a paraffin block with stained tissue, and a ribbon of 4 µm sections coming off
// its face as the page scrolls. An illustration made in code, not a photograph or a render of
// any machine. Without JavaScript or WebGL a flat drawing of the block stands in.

const MAGS: Mag[] = [1, 10, 40];
const fmt = new Intl.NumberFormat("en-CA");
const um = (n: number) => `${n < 0 ? "−" : n > 0 ? "+" : " "}${fmt.format(Math.abs(n))}`;

function Cross({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute h-3.5 w-3.5 ${className}`}>
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-ink/45" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink/45" />
    </span>
  );
}

function Fallback() {
  // The block seen from above and in front: cassette, wax, and the tissue on the cut face.
  return (
    <svg viewBox="0 0 900 300" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      <polygon points="150,190 470,190 520,250 100,250" fill="#d6cbe8" />
      <polygon points="100,250 520,250 520,262 100,262" fill="#c3b6db" />
      <polygon points="190,92 430,92 480,190 140,190" fill="#f7f6f2" stroke="#d8d5cc" />
      <polygon points="140,190 480,190 480,214 140,214" fill="#ece7ef" />
      <ellipse cx="310" cy="141" rx="118" ry="34" fill="#c984aa" fillOpacity="0.45" />
      <ellipse cx="300" cy="138" rx="74" ry="20" fill="#4a2d7a" fillOpacity="0.3" />
      <polygon points="455,120 560,104 790,112 800,150 572,146 470,172" fill="#f7f6f2" fillOpacity="0.8" stroke="#d8d5cc" />
      <ellipse cx="530" cy="138" rx="44" ry="15" fill="#c984aa" fillOpacity="0.4" />
      <ellipse cx="690" cy="130" rx="62" ry="14" fill="#c984aa" fillOpacity="0.4" />
      <ellipse cx="686" cy="129" rx="34" ry="8" fill="#4a2d7a" fillOpacity="0.25" />
    </svg>
  );
}

export default function SlideArt() {
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const specimen = useRef<Specimen | null>(null);
  const [ready, setReady] = useState(false);
  const [mag, setMag] = useState<Mag>(1);
  const [readout, setReadout] = useState<Readout>(null);
  const [scale, setScale] = useState<ScaleBar | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!canvas || !stage || !frame) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    let disposed = false;
    let s: Specimen | null = null;
    let io: IntersectionObserver | null = null;
    let ro: ResizeObserver | null = null;

    const progress = () => {
      const r = frame.getBoundingClientRect();
      const span = r.top + window.scrollY + r.height * 0.9;
      return 0.3 + 0.7 * Math.max(0, Math.min(1, window.scrollY / span));
    };
    const onScroll = () => s?.setProgress(progress());

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      s?.setPointer(nx, ny, Math.abs(nx) <= 1 && Math.abs(ny) <= 1);
    };
    const onLeave = () => s?.setPointer(0, 0, false);

    import("./specimen-scene")
      .then(({ createSpecimen }) => {
        if (disposed) return;
        try {
          s = createSpecimen(canvas, { still, small, onPointer: setReadout, onScale: setScale });
        } catch {
          return; // no WebGL: the drawing stays
        }
        specimen.current = s;
        setReady(true);
        s.setProgress(progress());
        io = new IntersectionObserver(([e]) => (e.isIntersecting ? s?.start() : s?.stop()));
        io.observe(frame);
        ro = new ResizeObserver(() => s?.resize());
        ro.observe(stage);
        window.addEventListener("scroll", onScroll, { passive: true });
        stage.addEventListener("pointermove", onMove);
        stage.addEventListener("pointerdown", onMove);
        stage.addEventListener("pointerleave", onLeave);
        stage.addEventListener("pointercancel", onLeave);
      })
      .catch(() => {});

    return () => {
      disposed = true;
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointercancel", onLeave);
      s?.dispose();
      specimen.current = null;
    };
  }, []);

  const choose = (m: Mag) => {
    setMag(m);
    specimen.current?.setMag(m);
  };

  const toggle = (
    <div role="group" aria-label="Magnification" className="flex gap-1">
      {MAGS.map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={mag === m}
          disabled={!ready}
          onClick={() => choose(m)}
          className={`min-h-8 min-w-10 rounded-full border px-2 tabular-nums transition-colors disabled:opacity-40 ${
            mag === m ? "border-accent bg-accent text-paper" : "border-ink/30 hover:border-accent hover:text-accent"
          }`}
        >
          {m}&times;
        </button>
      ))}
    </div>
  );

  return (
    <div
      ref={frameRef}
      className="relative flex aspect-[4/3] sm:aspect-[3/1] overflow-hidden rounded-[1.75rem] border border-ink/25 bg-white/60 shadow-[0_30px_60px_-30px_rgba(74,45,122,0.35)]"
    >
      <div className="hidden sm:flex w-[17%] shrink-0 flex-col justify-between border-r border-ink/15 bg-tint/70 p-4 lg:p-6 font-mono text-[0.6875rem] lg:text-xs leading-relaxed text-ink-2">
        <span>
          KASKARAA
          <br />
          INSTRUMENTS
        </span>
        <span className="flex flex-col gap-2">
          <span>MAGNIFICATION</span>
          {toggle}
        </span>
        <span>
          H&amp;E
          <br />
          4 &micro;m SECTIONS
        </span>
      </div>

      <div
        ref={stageRef}
        role="img"
        aria-label="Illustration of a paraffin wax block holding a stained tissue sample, with a ribbon of thin sections coming off its cut face"
        className="relative min-w-0 flex-1 touch-pan-y cursor-crosshair"
      >
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
          <Fallback />
        </div>
        <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />

        <Cross className="left-4 top-4" />
        <Cross className="right-4 top-4" />
        <Cross className="left-4 bottom-4" />
        <Cross className="right-4 bottom-4" />

        <div aria-hidden="true" className={`pointer-events-none absolute right-8 bottom-8 ${ready ? "flex" : "hidden"} flex-col items-end gap-2 rounded-lg bg-paper/90 px-2.5 py-2 font-mono text-[0.6875rem] lg:text-xs text-ink-2 tabular-nums`}>
          {ready && (
            <span className="hidden sm:grid grid-cols-[auto_4.5rem_auto_auto_4.5rem_auto] gap-x-1.5 text-right">
              <span>X</span>
              <span>{readout ? um(readout.x) : "\u2014"}</span>
              <span>µm</span>
              <span className="pl-3">Y</span>
              <span>{readout ? um(readout.y) : "\u2014"}</span>
              <span>µm</span>
            </span>
          )}
          {ready && scale && (
            <span className="flex flex-col items-end gap-1">
              <span>{scale.label}</span>
              <span className="block h-1.5 border-x border-b border-ink/60" style={{ width: `${scale.px}px` }} />
            </span>
          )}
        </div>
      </div>

      <div className="sm:hidden absolute left-8 bottom-8 font-mono text-[0.6875rem] text-ink-2">{toggle}</div>
    </div>
  );
}
