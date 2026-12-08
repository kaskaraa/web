import VacancyChart from "./vacancy";

const events: { year: string; text: string; now?: boolean }[] = [
  { year: "2017", text: "The FDA lets pathologists diagnose from a screen" },
  { year: "2021", text: "The FDA authorises the first AI that reads slides" },
  { year: "Today", text: "A person still makes every slide by hand", now: true },
];

const source = "text-small text-ink-2";

// One sheet, no cards: the vacancy chart and 2.1M share a row, the dated log sits under a rule.
export default function Data() {
  return (
    <div className="grid12 gap-y-12">
      <figure className="col-span-4 lg:col-[1/9]">
        <figcaption>
          <h2 className="text-h2-sm lg:text-h2">One in five of these jobs is empty</h2>
          <p className="mt-6 max-w-measure">
            Histology is the lab that turns tissue into slides. Its vacancy rate in the U.S. has
            nearly quadrupled in seven years.
          </p>
        </figcaption>
        <div className="mt-12">
          <VacancyChart />
        </div>
        <p className={`mt-3 ${source}`}>ASCP Vacancy Surveys of medical laboratories in the United States. The first bar is the <span className="whitespace-nowrap">2016-17</span> survey.</p>
      </figure>

      <div className="col-span-4 lg:col-[10/13] lg:self-end">
        <h2 className="text-figure-sm lg:text-figure">2.1M</h2>
        <p className="mt-3">new cancer cases projected in the United States in 2026.</p>
        <p className={`mt-3 ${source}`}>American Cancer Society, Cancer Statistics 2026</p>
      </div>

      <div className="col-span-4 grid12 gap-y-6 border-t border-rule pt-12 lg:col-[1/13] lg:mt-12">
        <h2 className="col-span-4 text-h2-sm">The slide got left behind</h2>
        <div className="col-span-4 lg:col-[6/13]">
          <ol className="border-l border-ink-2">
            {events.map((e) => (
              <li
                key={e.year}
                className="relative grid grid-cols-[4.5rem_1fr] items-baseline sm:grid-cols-[5.5rem_1fr] gap-x-4 py-4 pl-6"
              >
                <span
                  aria-hidden="true"
                  className={e.now ? "tick tick-now" : "tick"}
                />
                <span className={`font-demi ${e.now ? "text-lamp-ink" : "text-ink"}`}>{e.year}</span>
                <span className={e.now ? "font-demi" : ""}>{e.text}</span>
              </li>
            ))}
          </ol>
          <p className={`mt-4 ${source}`}>U.S. Food and Drug Administration</p>
        </div>
      </div>
    </div>
  );
}
