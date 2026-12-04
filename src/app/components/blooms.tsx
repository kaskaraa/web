// Soft fields of stain colour drifting behind a section. Decoration only.
export type Bloom = {
  c: string; // colour
  x: string; // left
  y: string; // top
  s: string; // size
  o?: number; // opacity
  t?: string; // drift period
  d?: string; // delay
  dx?: string;
  dy?: string;
};

export default function Blooms({ items, blur = "70px", className = "", top }: { items: Bloom[]; blur?: string; className?: string; top?: string }) {
  return (
    <div aria-hidden="true" className={`blooms ${className}`} style={{ "--blur": blur, ...(top ? { top } : {}) } as React.CSSProperties}>
      {items.map((b, i) => (
        <span
          key={i}
          style={
            {
              left: b.x,
              top: b.y,
              width: b.s,
              height: b.s,
              background: b.c,
              "--o": b.o ?? 0.55,
              "--t": b.t ?? "22s",
              "--d": b.d ?? "0s",
              "--dx": b.dx ?? "6%",
              "--dy": b.dy ?? "-5%",
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
