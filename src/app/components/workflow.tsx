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
// Each stage gets one of the stain colours, so the pipeline reads as colour moving down the line.
const tint = ["var(--color-nuclear)", "var(--color-collagen)", "var(--color-dab)", "var(--color-accent)", "var(--color-eosin-deep)"];

// Only what is already public: who makes the slide, how it is checked, where things stand.
const compare: { row: string; today: string; ours: string }[] = [
  { row: "Made by", today: "A histotechnologist, by hand, one slide at a time", ours: "The machine" },
  { row: "Checked", today: "By eye, at the bench", ours: "By a camera, before the slide moves on" },
  { row: "Where it stands", today: "How nearly every lab works today", ours: "The first machine is being built in Montreal" },
];

export default function Workflow() {
  const [pinned, setPinned] = useState(OURS);
  const [hover, setHover] = useState<number | null>(null);
  // On wide screens with motion allowed, the pipeline stays in place while the page scrolls
  // and the stages light up one after another; slide preparation gets the longest stop.
  const [scrolly, setScrolly] = useState(false);
  const [fill, setFill] = useState(1);
  const wrap = useRef<HTMLDivElement>(null);
  const active = hover ?? pinned;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const on = () => setScrolly(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!scrolly) {
      setFill(1);
      return;
    }
    // Stops along the scroll: each stage one share, slide preparation two.
    const stops = [0, 1, 2, 3, 3, 4];
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(0.9999, -r.top / Math.max(1, r.height - window.innerHeight)));
      const i = stops[Math.floor(p * stops.length)];
      setPinned(i);
      setFill(i / (stages.length - 1));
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
  const stage = stages[active];

  return (
    <div ref={wrap} style={scrolly ? { height: "360vh" } : undefined}>
    <div className={scrolly ? "sticky top-0 flex h-screen flex-col justify-center pt-16" : ""}>
    <figure data-reveal>
      {scrolly && (
        <p aria-hidden="true" className="mb-10 text-center font-mono text-xs uppercase tracking-[0.1em] text-ink-2">
          From patient to diagnosis
        </p>
      )}
      <figcaption className="sr-only">
        The stages of the histology lab, in order: accessioning, tissue examination, tissue processing
        and embedding, slide preparation, then staining and mounting. Select a stage to read
        about it.
      </figcaption>
      <div className="relative">
        <div aria-hidden="true" className="flow-line hidden md:block absolute left-[10%] right-[10%] top-[1.6875rem] h-px bg-ink/30" />
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[10%] top-[1.6875rem] h-[3px] -mt-px rounded-full bg-gradient-to-r from-nuclear via-accent to-eosin-deep transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: `${fill * 80}%` }}
        />
        <ol className="relative grid gap-2 md:grid-cols-5 md:gap-0" onMouseLeave={() => setHover(null)}>
          {stages.map((s, i) => (
            <li key={s.name} className="flow-step relative" style={{ "--i": i } as React.CSSProperties}>
              <button
                type="button"
                aria-pressed={pinned === i}
                aria-controls="stage-detail"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => setPinned(i)}
                className="flex w-full items-center gap-4 rounded-2xl px-3 py-4 text-left md:flex-col md:gap-5 md:text-center"
              >
                <span
                  className={`block h-6 w-6 shrink-0 rounded-full border-2 transition-colors duration-300 ${
                    s.ours ? "flow-pulse border-accent bg-paper" : i === active ? "" : "border-ink bg-ink"
                  }`}
                  style={i === active && !s.ours ? { borderColor: tint[i], background: tint[i] } : undefined}
                />
                <span
                  className={`text-xl leading-snug underline-offset-[0.35em] decoration-1 transition-colors duration-300 md:px-2 ${
                    s.ours ? "font-semibold text-accent" : ""
                  } ${i === active ? "underline" : ""}`}
                  style={i === active && !s.ours ? { color: tint[i] } : undefined}
                >
                  {s.name}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div id="stage-detail" className="mt-8 min-h-[13rem]" aria-live="polite">
        <div key={active} className="panel-in md:grid md:grid-cols-[1fr_auto] md:gap-12">
          <div>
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
          <span
            aria-hidden="true"
            className="hidden md:block display text-[9rem] leading-[0.8] tabular-nums transition-colors duration-500"
            style={{ color: tint[active] }}
          >
            {String(active + 1).padStart(2, "0")}
          </span>
        </div>
      </div>
    </figure>
    </div>
    </div>
  );
}
