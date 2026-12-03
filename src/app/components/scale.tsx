// Thicknesses in micrometres, drawn to one scale. Typical values, rounded.
const things: { name: string; um: number; ours?: boolean }[] = [
  { name: "Sheet of paper", um: 100 },
  { name: "Human hair", um: 70 },
  { name: "Red blood cell", um: 8 },
  { name: "Tissue section", um: 4, ours: true },
];

export default function Scale() {
  return (
    <figure className="rounded-3xl bg-tint p-7 sm:p-12 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:items-end" data-reveal>
      <figcaption>
        <p className="display text-7xl sm:text-8xl text-accent tabular-nums">
          <span data-count="4">4</span>
          <span className="text-4xl sm:text-5xl"> &micro;m</span>
        </p>
        <h2 className="display mt-6 text-3xl sm:text-4xl">The slice on a slide is thinner than a single blood cell</h2>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">
          Four thousandths of a millimetre. A little too thick and the cells pile up and hide
          each other. A little too thin and the tissue tears. Today a person does this by
          hand, slide after slide, all day.
        </p>
      </figcaption>

      <div
        role="img"
        aria-label="Thickness to scale: a sheet of paper is about 100 micrometres, a human hair about 70, a red blood cell about 8, and a tissue section about 4."
      >
        <div className="grid grid-cols-4 items-end gap-3 sm:gap-6 border-b border-ink/40 h-[13.5rem]">
          {things.map((t, i) => (
            <div key={t.name} className="relative flex h-full flex-col justify-end">
              <span
                className={`vbar-label absolute inset-x-0 text-center tabular-nums leading-none ${t.ours ? "text-xl font-semibold text-accent" : "text-base text-ink-2"}`}
                style={{ bottom: `calc(${t.um * 2}px + 0.6rem)`, "--i": i } as React.CSSProperties}
              >
                {t.um} &micro;m
              </span>
              <span
                className={`bar block w-full rounded-t-[3px] ${t.ours ? "bg-accent" : "bg-accent/30"}`}
                style={{ height: `${t.um * 2}px`, "--i": i } as React.CSSProperties}
              />
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3 sm:gap-6 text-center text-sm sm:text-base leading-tight">
          {things.map((t) => (
            <span key={t.name} className={t.ours ? "font-semibold text-accent" : ""}>
              {t.name}
            </span>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-2">Heights are to scale, magnified about 500 times.</p>
      </div>
    </figure>
  );
}
