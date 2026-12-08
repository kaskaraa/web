"use client";

import { useEffect, useRef, useState } from "react";

// The stages a tissue sample passes through in the histology lab. Ours is highlighted and
// selected at first, so the comparison shows without JavaScript too.
const stages: { name: string; note: string; ours?: boolean }[] = [
  { name: "Accessioning", note: "The sample arrives, is logged and gets its case number and labels." },
  { name: "Tissue examination", note: "The tissue is examined, described and cut to fit into small plastic cassettes." },
  { name: "Tissue processing and embedding", note: "Machines replace the water in the tissue with paraffin wax overnight; then it is set in a wax block." },
  { name: "Slide preparation", note: "", ours: true },
  { name: "Staining and mounting", note: "Machines stain the slide and seal it under a thin glass coverslip." },
];
const OURS = stages.findIndex((s) => s.ours);

// Only what is already public: who makes the slide and how it is checked.
const compare: { row: string; today: string; ours: string }[] = [
  { row: "Made by", today: "A histotechnologist, by hand, one slide at a time", ours: "The machine" },
  { row: "Checked", today: "By eye, at the bench", ours: "By a camera, before the slide moves on" },
];

const nn = (i: number) => String(i + 1).padStart(2, "0");
// Same query as the `.pin` rule in globals.css: the CSS sets the height, JS only reads the scroll.
// lg and a screen tall enough to hold the whole scene; below that the stages are picked by hand.
const PIN = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

type Stage = (typeof stages)[number];
// The detail for one stage. Every stage's detail is also laid, invisible, in the same grid cell, so
// the cell is always as tall as the tallest and nothing below moves when the stage changes.
function Detail({ stage, i }: { stage: Stage; i: number }) {
  return (
    <>
      <p className="label">
        Stage {nn(i)} of 05 &nbsp;/&nbsp; {stage.name}
      </p>
      {stage.ours ? (
        <dl className="mt-4 grid md:grid-cols-[minmax(9rem,1fr)_2fr_2fr] md:border-t md:border-rule md:pt-1">
          <div className="hidden md:contents" aria-hidden="true">
            <span className="py-3" />
            <span className="label py-3 pr-6">Today</span>
            <span className="label py-3">Kaskaraa</span>
          </div>
          {compare.map((c) => (
            <div key={c.row} className="contents">
              <dt className="label border-t border-rule pt-4 pr-6 md:pb-4">{c.row}</dt>
              <dd className="py-1 pr-6 md:border-t md:border-rule md:py-4">
                <span className="label md:sr-only">Today: </span>
                {c.today}
              </dd>
              <dd className="pb-4 font-demi md:border-t md:border-rule md:py-4">
                <span className="label md:sr-only">Kaskaraa: </span>
                {c.ours}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-4 max-w-lead text-lead-sm md:text-lead">{stage.note}</p>
      )}
    </>
  );
}

// The H2 and lead come in as children, so they sit in the same place in both structures.
export default function Workflow({ children }: { children: React.ReactNode }) {
  const [pinned, setPinned] = useState(OURS);
  const [hover, setHover] = useState<number | null>(null);
  const [scrolly, setScrolly] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const active = hover ?? pinned;
  const stage = stages[active];

  useEffect(() => {
    const mq = window.matchMedia(PIN);
    const on = () => setScrolly(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!scrolly) return;
    // Stops along the scroll: each stage one share, slide preparation two.
    const stops = [0, 1, 2, 3, 3, 4];
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      // Progress over the pinned stretch only (the tail after the scene), so the scene lets go at the last stop.
      const top = parseFloat(getComputedStyle(el.firstElementChild!).top) || 0;
      const tail = el.lastElementChild!.getBoundingClientRect().height;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(0.9999, (top - r.top) / Math.max(1, tail)));
      setPinned(stops[Math.floor(p * stops.length)]);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [scrolly]);

  return (
    <div ref={wrap} className="pin">
      <div className="pin-box">
        <div className="wrap grid12 gap-y-10 lg:grid-rows-[auto_1fr] lg:gap-y-12">
          <div className="col-span-4 lg:col-[1/7] lg:row-[1]">{children}</div>

          <figure className="col-span-4 lg:col-[8/13] lg:row-[1/3]">
            <figcaption className="sr-only">
              The stages of the histology lab, in order: accessioning, tissue examination, tissue processing
              and embedding, slide preparation, then staining and mounting. Select a stage to read
              about it.
            </figcaption>

            {/* (a) Record list: only without JS, at any width. */}
            <ol className="border-t border-rule [.js_&]:hidden">
              {stages.map((s, i) => (
                <li key={s.name} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-rule py-6">
                  <span aria-hidden="true" className="label">{nn(i)}</span>
                  <div>
                    <p className={`w-fit text-h3 ${s.ours ? "text-lamp-ink" : "text-ink"}`}>
                      {s.name}
                      {s.ours && <span aria-hidden="true" className="mt-2 block h-0.5 w-full bg-lamp" />}
                    </p>
                    {s.ours ? (
                      <dl className="mt-4">
                        {compare.map((c) => (
                          <div key={c.row} className="border-t border-rule py-3">
                            <dt className="label">{c.row}</dt>
                            <dd className="mt-1">
                              <span className="label">Today: </span>
                              {c.today}
                            </dd>
                            <dd className="mt-1 font-demi">
                              <span className="label">Kaskaraa: </span>
                              {c.ours}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <p className="mt-2">{s.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {/* (b) Interactive list: with JS, at every width (pinned to the scroll on lg). */}
            <ol className="relative hidden border-l border-rule [.js_&]:block" onMouseLeave={() => setHover(null)}>
              <span
                aria-hidden="true"
                className="absolute -left-px top-0 h-full w-0.5 origin-top bg-ink transition-transform duration-[var(--dur-state)] ease-out"
                style={{ transform: `scaleY(${(active + 0.5) / stages.length})` }}
              />
              {stages.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.name}>
                    <button
                      type="button"
                      aria-pressed={pinned === i}
                      aria-controls="stage-detail"
                      onMouseEnter={() => setHover(i)}
                      onFocus={() => setHover(i)}
                      onBlur={() => setHover(null)}
                      onClick={() => setPinned(i)}
                      className="press grid min-h-11 w-full cursor-pointer grid-cols-[3rem_1fr] items-baseline py-3.5 pl-6 text-left"
                    >
                      <span aria-hidden="true" className="label">{nn(i)}</span>
                      <span
                        className={`block w-fit text-h3 transition-colors duration-[var(--dur-hover)] ease-out ${
                          s.ours ? "text-lamp-ink" : on ? "text-ink" : "text-ink-2"
                        }`}
                      >
                        {s.name}
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 block h-0.5 w-full origin-left transition-transform duration-[var(--dur-state)] ease-out ${
                            s.ours ? "bg-lamp" : "bg-ink"
                          } ${on ? "scale-x-100" : "scale-x-0"}`}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </figure>

          {/* The stage detail: under the list below lg; on lg in the left column, ending level with the list. */}
          <div className="col-span-4 hidden grid-cols-1 [.js_&]:grid lg:col-[1/7] lg:row-[2] lg:self-end">
            <div id="stage-detail" aria-live="polite" className="col-start-1 row-start-1">
              <Detail stage={stage} i={active} />
            </div>
            {stages.map((s, i) => (
              <div key={s.name} aria-hidden="true" className="invisible col-start-1 row-start-1">
                <Detail stage={s} i={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="pin-tail" />
    </div>
  );
}
