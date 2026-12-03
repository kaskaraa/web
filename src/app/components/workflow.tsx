const steps: { name: string; note: string; manual?: boolean }[] = [
  { name: "Tissue processing", note: "Automated" },
  { name: "Slide preparation", note: "By hand", manual: true },
  { name: "Staining", note: "Automated" },
  { name: "Scanning", note: "Automated" },
  { name: "Reading", note: "Digital, AI-assisted" },
];

// The path from tissue to diagnosis. Every step is automated except one.
export default function Workflow() {
  return (
    <figure data-reveal>
      <figcaption className="sr-only">
        The path from tissue to diagnosis: tissue processing, staining, scanning and reading are
        automated or digital. Slide preparation is still done by hand.
      </figcaption>
      <div className="relative" aria-hidden="true">
        <div className="flow-line hidden md:block absolute left-[10%] right-[10%] top-[0.6875rem] h-px bg-ink/50" />
        <ol className="relative grid gap-4 md:grid-cols-5 md:gap-0">
          {steps.map((s, i) => (
            <li key={s.name} className="flow-step flex items-center gap-4 md:flex-col md:gap-5" style={{ "--i": i } as React.CSSProperties}>
              <span
                className={`block h-6 w-6 shrink-0 rounded-full border-2 ${
                  s.manual ? "flow-pulse border-accent bg-paper" : "border-ink bg-ink"
                }`}
              />
              <span className="md:text-center">
                <span className={`block text-xl ${s.manual ? "font-semibold text-accent" : ""}`}>{s.name}</span>
                <span className={`block text-base ${s.manual ? "text-accent" : "text-ink-2"}`}>{s.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
