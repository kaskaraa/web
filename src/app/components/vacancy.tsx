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
  const [scrubbing, setScrubbing] = useState(false);
  const plot = useRef<HTMLDivElement>(null);

  const pick = (clientX: number) => {
    const r = plot.current?.getBoundingClientRect();
    if (!r) return;
    const i = Math.floor(((clientX - r.left) / r.width) * vacancy.length);
    setActive(Math.max(0, Math.min(last, i)));
  };

  const [year, v] = vacancy[active];
  const g = growth(v);

  return (
    <div className="mt-10 flex flex-1 flex-col justify-end">
      <p className="mb-6 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-ink/20 pt-3 font-semibold text-xs uppercase tracking-[0.08em] text-ink-2 tabular-nums" aria-live="polite">
        <span>ASCP {year}</span>
        <span className="text-ink">{v.toFixed(1)}% vacant</span>
        <span className={active ? "text-accent" : ""}>{active ? `${g > 0 ? "+" : ""}${g}% since 2017` : "Baseline"}</span>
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
          setActive(last);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") setActive((a) => Math.max(0, a - 1));
          else if (e.key === "ArrowRight" || e.key === "ArrowUp") setActive((a) => Math.min(last, a + 1));
          else if (e.key === "Home") setActive(0);
          else if (e.key === "End") setActive(last);
          else return;
          e.preventDefault();
        }}
        className="relative cursor-ew-resize touch-pan-y select-none rounded-sm focus-visible:outline-offset-8"
      >
        <div className="grid h-56 sm:h-72 grid-cols-5 gap-3 sm:gap-6 border-b border-ink/30">
          {vacancy.map(([y, val], i) => {
            const h = (val / top) * 100;
            const solid = i === last;
            const on = i === active;
            return (
              <div key={y} className="relative">
                <span
                  className={`bar-label absolute inset-x-0 z-10 mx-auto w-fit bg-tint px-1.5 text-center tabular-nums leading-none whitespace-nowrap transition-colors duration-150 ${
                    solid ? "text-2xl sm:text-3xl xl:text-4xl font-light text-accent" : `text-base sm:text-xl ${on ? "text-accent" : ""}`
                  }`}
                  style={{ bottom: `calc(${h}% + 0.5rem)`, "--i": i } as React.CSSProperties}
                >
                  {val}%
                </span>
                <span
                  className={`bar gauge absolute inset-x-0 bottom-0 rounded-t-xl transition-colors duration-150 ${solid ? "bg-accent" : on ? "bg-accent/45" : "bg-accent/30"}`}
                  style={
                    {
                      height: `${h}%`,
                      "--i": i,
                      "--tick": solid ? "rgba(233,227,242,0.55)" : "rgba(74,45,122,0.35)",
                      // One tick per percentage point, a longer one every five, read from the baseline.
                      backgroundSize: `22% calc(100% / ${val}), 44% calc(500% / ${val})`,
                    } as React.CSSProperties
                  }
                />
              </div>
            );
          })}
        </div>
        <span
          aria-hidden="true"
          className="scrub-line pointer-events-none absolute -top-4 bottom-0 z-0 w-px bg-accent"
          style={{ left: `calc(${((active + 0.5) / vacancy.length) * 100}% )` }}
        >
          <span className="absolute -left-[3px] -top-[3px] h-[7px] w-[7px] rounded-full bg-accent" />
        </span>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-3 sm:gap-6 text-center text-sm sm:text-base text-ink-2 tabular-nums">
        {vacancy.map(([y], i) => (
          <span key={y} className={`transition-colors duration-150 ${i === active ? "text-accent font-semibold" : ""}`}>
            {y}
          </span>
        ))}
      </div>
    </div>
  );
}
