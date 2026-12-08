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

// µm stays lowercase in the small-caps readout: small caps would make the m read as M (micromolar).
const um = <span className="[font-variant-caps:normal]">µm</span>;

const ratio = (um: number) => {
  const r = um / SECTION;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
};

// Pick a bar to lay a 4 µm line across it and read how many sections fit in its thickness.
// The section bar is solid lamp; the others are hatched, denser when picked.
export default function ScaleBars() {
  const [pick, setPick] = useState(0);
  const t = things[pick];

  return (
    <div>
      <p className="label mb-8" aria-live="polite">
        {t.ours ? (
          <span className="text-lamp-ink">Tissue section, 4 {um}</span>
        ) : (
          <>
            <span className="text-ink">{t.name}, {t.um} {um}</span>{" "}
            <span className="ml-4 text-ink">
              {t.um === 8 ? "The section is half as thick" : `The section is ${ratio(t.um)}× thinner`}
            </span>
          </>
        )}
      </p>
      <div className="grid grid-cols-4 items-end gap-3 border-b border-ink lg:gap-6">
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
              className="press relative flex h-[13.5rem] flex-col justify-end focus-visible:outline-offset-4"
            >
              <span
                className={`absolute inset-x-0 text-center leading-none whitespace-nowrap transition-colors duration-[var(--dur-hover)] ease-out ${
                  x.ours ? "font-demi text-lamp-ink" : `text-small ${on ? "text-ink" : "text-ink-2"}`
                }`}
                style={{ bottom: `calc(${x.um * PX}px + 0.625rem)` }}
              >
                {x.um} &micro;m
              </span>
              <span
                className={`block w-full ${x.ours ? "bg-lamp" : on ? "hatch hatch-on" : "hatch"}`}
                style={{ height: `${x.um * PX}px` }}
              />
              {/* The 4 µm line, laid across the picked bar at the height of one section. */}
              {!x.ours && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 h-px lg:-inset-x-1.5 bg-ink outline-2 outline-paper transition-opacity duration-[var(--dur-scrub)] ease-out ${on ? "opacity-100" : "opacity-0"}`}
                  style={{ bottom: `${SECTION * PX}px` }}
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3 text-center text-small leading-tight lg:gap-6">
        {things.map((x, i) => (
          <span
            key={x.name}
            className={`transition-colors duration-[var(--dur-hover)] ease-out ${x.ours ? "text-lamp-ink" : i === pick ? "text-ink" : "text-ink-2"}`}
          >
            {x.name}
          </span>
        ))}
      </div>
      <p className="mt-6 text-small text-ink-2">Heights are to scale, magnified about 500 times. The thin line marks 4 &micro;m.</p>
    </div>
  );
}
