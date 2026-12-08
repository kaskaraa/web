"use client";

import { useRef, useState } from "react";

// Histology vacancy rate reported by each ASCP Vacancy Survey of U.S. medical laboratories.
// The first survey covered 2016-17 and is labelled 2017.
const vacancy: [string, number][] = [
  ["2017", 5.6],
  ["2018", 8.4],
  ["2020", 8.6],
  ["2022", 13.2],
  ["2024", 20.5],
];
const top = 22;
const base = vacancy[0][1];
const growth = (v: number) => Math.round((v / base - 1) * 100);

// Hover, drag or use the arrow keys to read each survey against the first one.
export default function VacancyChart() {
  const last = vacancy.length - 1;
  const [active, setActive] = useState(last);
  const go = setActive;
  const [scrubbing, setScrubbing] = useState(false);
  const plot = useRef<HTMLDivElement>(null);

  const pick = (clientX: number) => {
    const r = plot.current?.getBoundingClientRect();
    if (!r) return;
    const i = Math.floor(((clientX - r.left) / r.width) * vacancy.length);
    go(Math.max(0, Math.min(last, i)));
  };

  const [year, v] = vacancy[active];
  const g = growth(v);

  return (
    <div>
      <p className="mb-8 flex flex-wrap items-baseline gap-x-6 gap-y-1" aria-live="polite">
        <span className="label">ASCP {year}</span>
        <span className="text-h3 text-ink">{v.toFixed(1)}% vacant</span>
        <span className="font-demi text-ink-2">{active ? `${g > 0 ? "+" : ""}${g}% since 2017` : "Baseline"}</span>
      </p>
      <div
        ref={plot}
        role="slider"
        tabIndex={0}
        aria-label="Histology vacancy rate by survey year"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active}
        aria-valuetext={`${year}: ${v}% vacant${active ? `, up ${g}% since 2017` : ""}`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setScrubbing(true);
          pick(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" || scrubbing) pick(e.clientX);
        }}
        onPointerUp={() => setScrubbing(false)}
        onPointerCancel={() => setScrubbing(false)}
        onPointerLeave={() => {
          setScrubbing(false);
          go(last);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") go(Math.max(0, active - 1));
          else if (e.key === "ArrowRight" || e.key === "ArrowUp") go(Math.min(last, active + 1));
          else if (e.key === "Home") go(0);
          else if (e.key === "End") go(last);
          else return;
          e.preventDefault();
        }}
        className="relative cursor-ew-resize touch-pan-y select-none pt-12 focus-visible:outline-offset-8"
      >
        <div className="grid h-60 grid-cols-5 gap-3 border-b border-ink lg:h-80 lg:gap-6">
          {vacancy.map(([y, val], i) => {
            const h = (val / top) * 100;
            const solid = i === last;
            const on = i === active;
            return (
              <div key={y} className="relative">
                <span
                  className={`absolute bottom-0 inset-x-0 ${solid ? "bg-lamp" : on ? "hatch hatch-on" : "hatch"}`}
                  style={{ height: `${h}%` }}
                />
                <span
                  className={`absolute bg-paper px-1 text-center whitespace-nowrap transition-colors duration-[var(--dur-hover)] ease-out ${
                    solid
                      ? "left-1/2 -translate-x-1/2 text-small text-lamp-ink sm:text-h3 lg:text-h2-sm"
                      : `left-1/2 -translate-x-1/2 text-small ${on ? "text-ink" : "text-ink-2"}`
                  }`}
                  style={{ bottom: `calc(${h}% + 0.5rem)` }}
                >
                  {val}%
                </span>
              </div>
            );
          })}
        </div>
        {/* Scrub hairline: from the baseline up to the active bar's cap, square at the cap, so it never
            crosses a value label. Moved by transforms only; on 2024 it runs up through the solid bar. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-12 bottom-0 grid grid-cols-5 gap-3 [--gap:0.75rem] lg:gap-6 lg:[--gap:1.5rem]">
          <span
            className="relative col-start-1 transition-transform duration-[var(--dur-scrub)] ease-out"
            style={{ transform: `translateX(calc(${active} * (100% + var(--gap))))` }}
          >
            <span
              className="absolute inset-y-0 left-1/2 w-px origin-bottom bg-ink transition-transform duration-[var(--dur-scrub)] ease-out"
              style={{ transform: `scaleY(${v / top})` }}
            />
            <span
              className="absolute inset-0 transition-transform duration-[var(--dur-scrub)] ease-out"
              style={{ transform: `translateY(${(1 - v / top) * 100}%)` }}
            >
              <span className="absolute top-0 left-1/2 size-[5px] -translate-x-1/2 -translate-y-1/2 bg-ink" />
            </span>
          </span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-3 text-center text-small lg:gap-6">
        {vacancy.map(([y], i) => (
          <span
            key={y}
            className={`transition-colors duration-[var(--dur-hover)] ease-out ${i === last ? "text-lamp-ink" : i === active ? "text-ink" : "text-ink-2"} ${
              i === active ? "underline decoration-1 underline-offset-[0.25em]" : ""
            }`}
          >
            {y}
          </span>
        ))}
      </div>
    </div>
  );
}
