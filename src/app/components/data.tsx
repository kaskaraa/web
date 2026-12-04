import VacancyChart from "./vacancy";

const events: { year: string; text: string; now?: boolean }[] = [
  { year: "2017", text: "The FDA lets pathologists diagnose from a screen" },
  { year: "2021", text: "The FDA authorises the first AI that reads slides" },
  { year: "Today", text: "A person still makes every slide by hand", now: true },
];

const card = "rounded-3xl bg-tint p-7 sm:p-9";
const source = "mt-6 text-sm text-ink-2";

export default function Data() {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <figure className={`${card} lg:col-span-3 flex flex-col`} data-reveal>
        <figcaption>
          <h2 className="display text-3xl sm:text-4xl">One in five of these jobs is empty</h2>
          <p className="mt-3 max-w-[44ch] text-lg leading-snug">
            Histology is the lab that turns tissue into slides. Its vacancy rate in the U.S. has
            nearly quadrupled in seven years.
          </p>
        </figcaption>
        <VacancyChart />
        <p className={source}>ASCP Vacancy Surveys of medical laboratories in the United States. The first bar is the 2016-17 survey.</p>
      </figure>

      <div className="grid gap-4 lg:col-span-2">
        <div className={`${card} flex flex-col`} data-reveal style={{ "--delay": "0.12s" } as React.CSSProperties}>
          <h2 className="display text-6xl sm:text-7xl text-accent" data-parallax="0.04">2.1M</h2>
          <p className="mt-4 text-lg leading-snug">new cancer cases projected in the United States in 2026.</p>
          <p className={`${source} mt-auto pt-6`}>American Cancer Society, Cancer Statistics 2026</p>
        </div>

        <div className={card} data-reveal style={{ "--delay": "0.24s" } as React.CSSProperties}>
          <h2 className="display text-3xl sm:text-4xl">The slide got left behind</h2>
          <ol className="mt-7 space-y-0">
            {events.map((e, i) => (
              <li key={e.year} className="tl-step grid grid-cols-[1.25rem_4.25rem_1fr] items-start gap-x-3" style={{ "--i": i } as React.CSSProperties}>
                <span className="flex h-full flex-col items-center">
                  <span className={`mt-1.5 block h-3.5 w-3.5 rounded-full border-2 ${e.now ? "flow-pulse border-accent bg-tint" : "border-ink bg-ink"}`} />
                  {i < events.length - 1 && <span className="block w-px flex-1 min-h-6 bg-ink/40" />}
                </span>
                <span className={`text-lg font-semibold ${e.now ? "text-accent" : ""}`}>{e.year}</span>
                <span className={`pb-5 text-lg leading-snug ${e.now ? "text-accent" : ""}`}>{e.text}</span>
              </li>
            ))}
          </ol>
          <p className={`${source} !mt-1`}>U.S. Food and Drug Administration</p>
        </div>
      </div>
    </div>
  );
}
