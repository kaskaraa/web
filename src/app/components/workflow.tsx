// The stages a tissue sample passes through in the histology lab. One is highlighted.
const stages: { name: string; ours?: boolean }[] = [
  { name: "Accessioning" },
  { name: "Macroscopy" },
  { name: "Tissue processing and embedding" },
  { name: "Slide preparation", ours: true },
  { name: "Staining and mounting" },
];

export default function Workflow() {
  return (
    <figure data-reveal>
      <figcaption className="sr-only">
        The stages of the histology lab, in order: accessioning, macroscopy, tissue processing
        and embedding, slide preparation, then staining and mounting.
      </figcaption>
      <div className="relative" aria-hidden="true">
        <div className="flow-line hidden md:block absolute left-[10%] right-[10%] top-[0.6875rem] h-px bg-ink/50" />
        <ol className="relative grid gap-4 md:grid-cols-5 md:gap-0">
          {stages.map((s, i) => (
            <li key={s.name} className="flow-step flex items-center gap-4 md:flex-col md:gap-5" style={{ "--i": i } as React.CSSProperties}>
              <span className={`block h-6 w-6 shrink-0 rounded-full border-2 ${s.ours ? "flow-pulse border-accent bg-paper" : "border-ink bg-ink"}`} />
              <span className={`text-xl leading-snug md:px-3 md:text-center ${s.ours ? "font-semibold text-accent" : ""}`}>{s.name}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
