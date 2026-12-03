import LiveCount from "./live-count";

// Histology vacancy rate reported by each ASCP Vacancy Survey of U.S. medical laboratories.
const vacancy: [string, number][] = [
  ["2017", 5.6],
  ["2018", 8.4],
  ["2020", 8.6],
  ["2022", 13.2],
  ["2024", 20.5],
];
const top = 22;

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
        <div className="mt-10 flex flex-1 flex-col justify-end" role="img" aria-label="Bar chart of histology vacancy rates: 5.6% in 2016-17, 8.4% in 2018, 8.6% in 2020, 13.2% in 2022 and 20.5% in 2024.">
          <div className="grid h-56 sm:h-72 grid-cols-5 gap-3 sm:gap-6 border-b border-ink/30">
            {vacancy.map(([year, v], i) => {
              const last = i === vacancy.length - 1;
              const h = (v / top) * 100;
              return (
                <div key={year} className="relative">
                  <span
                    className={`bar-label absolute inset-x-0 text-center tabular-nums leading-none whitespace-nowrap ${
                      last ? "text-2xl sm:text-3xl xl:text-4xl font-light text-accent" : "text-base sm:text-xl"
                    }`}
                    style={{ bottom: `calc(${h}% + 0.5rem)`, "--i": i } as React.CSSProperties}
                  >
                    {v}%
                  </span>
                  <span
                    className={`bar absolute inset-x-0 bottom-0 rounded-t-xl ${last ? "bg-accent" : "bg-accent/30"}`}
                    style={{ height: `${h}%`, "--i": i } as React.CSSProperties}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-5 gap-3 sm:gap-6 text-center text-sm sm:text-base text-ink-2">
            {vacancy.map(([year]) => (
              <span key={year}>{year}</span>
            ))}
          </div>
        </div>
        <p className={source}>ASCP Vacancy Surveys of medical laboratories in the United States. The first bar is the 2016-17 survey.</p>
      </figure>

      <div className="grid gap-4 lg:col-span-2">
        <div className={`${card} flex flex-col`} data-reveal style={{ "--delay": "0.12s" } as React.CSSProperties}>
          <h2 className="display text-6xl sm:text-7xl text-accent tabular-nums">
            <span data-count="5800">5,800</span>
          </h2>
          <p className="mt-4 text-lg leading-snug">
            people in the United States are told they have cancer every day. That&apos;s one
            every 15 seconds.
          </p>
          <LiveCount />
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
