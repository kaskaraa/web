"use client";

import { useState } from "react";

// Thicknesses in micrometres, drawn to one scale. Typical values, rounded.
const things: { name: string; um: number; ours?: boolean }[] = [
  { name: "Sheet of paper", um: 100 },
  { name: "Human hair", um: 70 },
  { name: "Red blood cell", um: 8 },
  { name: "Tissue section", um: 4, ours: true },
];
const SECTION = 4;
const PX = 2; // pixels per micrometre

const ratio = (um: number) => {
  const r = um / SECTION;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
};

// Pick a bar to lay a 4 µm line across it and read how many sections fit in its thickness.
export default function ScaleBars() {
  const [pick, setPick] = useState(0);
  const t = things[pick];

  return (
    <div>
      <p className="mb-6 border-t border-ink/20 pt-3 font-mono text-xs uppercase tracking-[0.08em] text-ink-2 tabular-nums" aria-live="polite">
        {t.ours ? (
          <span className="text-accent">Tissue section, 4 <span className="normal-case">µm</span></span>
        ) : (
          <>
            <span className="text-ink">{t.name}, {t.um} <span className="normal-case">µm</span></span>
            <span className="ml-4 text-accent">
              {t.um === 8 ? "The section is half as thick" : `The section is ${ratio(t.um)}× thinner`}
            </span>
          </>
        )}
      </p>
      <div className="relative grid grid-cols-4 items-end gap-3 sm:gap-6 border-b border-ink/40 h-[13.5rem]">
        {things.map((x, i) => {
          const on = i === pick;
          return (
            <button
              key={x.name}
              type="button"
              aria-pressed={on}
              aria-label={`${x.name}, ${x.um} micrometres`}
              onMouseEnter={() => setPick(i)}
              onFocus={() => setPick(i)}
              onClick={() => setPick(i)}
              className="group relative flex h-full flex-col justify-end rounded-t-[3px] focus-visible:outline-offset-4"
            >
              <span
                className={`vbar-label absolute inset-x-0 text-center tabular-nums leading-none ${x.ours ? "text-xl font-semibold text-accent" : on ? "text-base text-accent" : "text-base text-ink-2"}`}
                style={{ bottom: `calc(${x.um * PX}px + 0.6rem)`, "--i": i } as React.CSSProperties}
              >
                {x.um} &micro;m
              </span>
              <span
                className={`bar block w-full rounded-t-[3px] transition-colors duration-300 ${x.ours ? "bg-accent" : on ? "bg-accent/45" : "bg-accent/30 group-hover:bg-accent/40"}`}
                style={{ height: `${x.um * PX}px`, "--i": i } as React.CSSProperties}
              />
              {/* The 4 µm line, laid across the picked bar at the height of one section. */}
              {!x.ours && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-x-1.5 h-px bg-accent shadow-[0_0_0_1px_rgba(233,227,242,0.9),0_0_10px_rgba(74,45,122,0.55)] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
                  style={{ bottom: `${SECTION * PX}px` }}
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3 sm:gap-6 text-center text-sm sm:text-base leading-tight">
        {things.map((x, i) => (
          <span key={x.name} className={x.ours || i === pick ? "font-semibold text-accent" : ""}>
            {x.name}
          </span>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-2">Heights are to scale, magnified about 500 times. The thin line marks 4 &micro;m.</p>
    </div>
  );
}
