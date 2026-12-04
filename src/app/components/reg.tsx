// A ruled line across the column with registration crosses at both ends, and an optional
// small label: the print-shop marks that frame each section.

function Plus({ className }: { className: string }) {
  return (
    <span className={`absolute top-1/2 h-[15px] w-[15px] -translate-y-1/2 ${className}`}>
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
    </span>
  );
}

export default function Reg({ label, dark = false }: { label?: string; dark?: boolean }) {
  const line = dark ? "bg-tint-2/25 text-tint-2/70" : "bg-ink/15 text-ink/50";
  return (
    <div aria-hidden="true" className="wrap">
      <div className={`reg relative h-px ${line}`} data-reveal>
        <Plus className="-left-[7px]" />
        <Plus className="-right-[7px]" />
        {label && (
          <span className={`absolute left-8 top-1/2 -translate-y-1/2 px-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] ${dark ? "bg-deep text-tint-2" : "bg-paper text-ink-2"}`}>
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
