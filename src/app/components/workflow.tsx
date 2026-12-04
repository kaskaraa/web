"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

// The stages a tissue sample passes through in the histology lab. Ours is highlighted and
// selected at first, so the comparison shows without JavaScript too.
const stages: { name: string; note: string; ours?: boolean }[] = [
  { name: "Accessioning", note: "The sample arrives, is logged and gets its case number and labels." },
  { name: "Macroscopy", note: "The tissue is examined, described and cut to fit into small plastic cassettes." },
  { name: "Tissue processing and embedding", note: "Machines replace the water in the tissue with paraffin wax overnight; then it is set in a wax block." },
  { name: "Slide preparation", note: "", ours: true },
  { name: "Staining and mounting", note: "Machines stain the slide and seal it under a thin glass coverslip." },
];
const OURS = stages.findIndex((s) => s.ours);

// Only what is already public: who makes the slide, how it is checked, where things stand.
const compare: { row: string; today: string; ours: string }[] = [
  { row: "Made by", today: "A histotechnologist, by hand, one slide at a time", ours: "The machine" },
  { row: "Checked", today: "By eye, at the bench", ours: "By a camera, before the slide moves on" },
  { row: "Where it stands", today: "How nearly every lab works today", ours: "The first machine is being built in Montreal" },
];

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Workflow() {
  const [pinned, setPinned] = useState(OURS);
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? pinned;
  const list = useRef<HTMLOListElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const measure = useCallback(() => {
    const el = items.current[active];
    const root = list.current;
    if (!el || !root) return;
    const a = el.getBoundingClientRect();
    const b = root.getBoundingClientRect();
    setBox({ x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height });
  }, [active]);

  useIso(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [measure]);

  const stage = stages[active];

  return (
    <figure data-reveal>
      <figcaption className="sr-only">
        The stages of the histology lab, in order: accessioning, macroscopy, tissue processing
        and embedding, slide preparation, then staining and mounting. Select a stage to read
        about it.
      </figcaption>
      <div className="relative">
        <div aria-hidden="true" className="flow-line hidden md:block absolute left-[10%] right-[10%] top-[1.6875rem] h-px bg-ink/50" />
        <ol ref={list} className="relative grid gap-2 md:grid-cols-5 md:gap-0" onMouseLeave={() => setHover(null)}>
          {box && (
            <span
              aria-hidden="true"
              className="stage-frame pointer-events-none absolute rounded-2xl border border-accent/60 bg-tint/50"
              style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
            >
              <span className="absolute -left-px -top-px h-2.5 w-2.5 border-l border-t border-accent" />
              <span className="absolute -right-px -top-px h-2.5 w-2.5 border-r border-t border-accent" />
              <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-accent" />
              <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-accent" />
            </span>
          )}
          {stages.map((s, i) => (
            <li key={s.name} className="flow-step relative" style={{ "--i": i } as React.CSSProperties}>
              <button
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                aria-pressed={pinned === i}
                aria-controls="stage-detail"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => setPinned(i)}
                className="flex w-full items-center gap-4 rounded-2xl px-3 py-4 text-left md:flex-col md:gap-5 md:text-center"
              >
                <span className={`block h-6 w-6 shrink-0 rounded-full border-2 ${s.ours ? "flow-pulse border-accent bg-paper" : "border-ink bg-ink"}`} />
                <span className={`text-xl leading-snug md:px-2 ${s.ours ? "font-semibold text-accent" : ""}`}>{s.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div id="stage-detail" className="mt-8 min-h-[13rem]" aria-live="polite">
        <div key={active} className="panel-in">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-2 tabular-nums">
            Stage {String(active + 1).padStart(2, "0")} of 05 &nbsp;/&nbsp; {stage.name}
          </p>
          {stage.ours ? (
            <dl className="mt-5 grid border-t border-ink/30 text-lg leading-snug md:grid-cols-[minmax(9rem,1fr)_2fr_2fr]">
              <div className="contents" aria-hidden="true">
                <dt className="hidden md:block py-3 pr-6" />
                <dd className="hidden md:block py-3 pr-6 font-mono text-xs uppercase tracking-[0.1em] text-ink-2">Today</dd>
                <dd className="hidden md:block py-3 font-mono text-xs uppercase tracking-[0.1em] text-accent">Kaskaraa</dd>
              </div>
              {compare.map((c) => (
                <div key={c.row} className="contents">
                  <dt className="border-t border-ink/15 pt-4 pb-1 md:py-4 pr-6 font-mono text-xs uppercase tracking-[0.1em] text-ink-2">{c.row}</dt>
                  <dd className="md:border-t border-ink/15 py-1 md:py-4 pr-6">
                    <span className="md:hidden font-mono text-xs uppercase tracking-[0.1em] text-ink-2">Today: </span>
                    {c.today}
                  </dd>
                  <dd className="md:border-t border-ink/15 pt-1 pb-4 md:py-4 font-semibold text-accent">
                    <span className="md:hidden font-mono text-xs font-normal uppercase tracking-[0.1em]">Kaskaraa: </span>
                    {c.ours}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-5 max-w-[56ch] border-t border-ink/30 pt-5 text-xl leading-relaxed">{stage.note}</p>
          )}
        </div>
      </div>
    </figure>
  );
}
