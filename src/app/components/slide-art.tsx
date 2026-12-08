// The hero figure: a stained tissue section on a glass slide, and a detail plate taken from a
// small square on it, joined by two leader lines. The drawings are made offline by
// `npm run art` (scripts/art/) and served as static SVGs; nothing here runs in the browser.
import art from "../art.json";

// Design boxes per breakpoint, in design units; the slide is 75 x 25 mm, `slide` units wide.
// Below lg the plate sits under the slide; on lg it stands beside it, so the whole figure fits the
// first screen, and the leader lines run sideways to the plate's left corners.
const boxes = {
  sm: { w: 358, h: 501, slide: 358, plate: { x: 0, y: 143.3, s: 358 }, min: 6, show: "sm:hidden", side: false },
  md: { w: 1000, h: 861, slide: 1000, plate: { x: 520, y: 381.3, s: 480 }, min: 8, show: "hidden sm:block lg:hidden", side: false },
  lg: { w: 1280, h: 420, slide: 820, plate: { x: 860, y: 0, s: 420 }, min: 8, show: "hidden lg:block", side: true },
};

function Leaders({ box }: { box: (typeof boxes)[keyof typeof boxes] }) {
  const k = box.slide / 75; // design units per mm
  const size = Math.max(box.min, art.source.size * k);
  const cx = (art.source.x + art.source.size / 2) * k;
  const cy = (art.source.y + art.source.size / 2) * k;
  const x0 = cx - size / 2, y0 = cy - size / 2, y1 = cy + size / 2, x1 = cx + size / 2;
  const { x, y, s } = box.plate;
  return (
    <svg
      viewBox={`0 0 ${box.w} ${box.h}`}
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${box.show}`}
    >
      {box.side ? (
        <>
          <line x1={x1} y1={y0} x2={x} y2={y} className="stroke-ink-2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1={x1} y1={y1} x2={x} y2={y + s} className="stroke-ink-2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </>
      ) : (
        <>
          <line x1={x0} y1={y1} x2={x} y2={y} className="stroke-ink-2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1={x1} y1={y1} x2={x + s} y2={y} className="stroke-ink-2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </>
      )}
      <rect x={x0} y={y0} width={size} height={size} fill="none" className="stroke-ink" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// µm stays lowercase: small caps would turn the m into a capital-looking M (micromolar).
const um = <span className="[font-variant-caps:normal]">&micro;m</span>;

export default function SlideArt() {
  return (
    <figure className="relative">
      <div
        role="img"
        aria-label="Illustration of a stained tissue section on a glass microscope slide"
        className="relative aspect-[358/501] w-full sm:aspect-[1000/861] lg:aspect-[1280/420]"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 aspect-[3/1] lg:right-auto lg:w-[64.0625%]">
          <picture>
            <source media="(min-width: 1024px)" srcSet="/art/specimen-1280.svg" />
            <source media="(min-width: 640px)" srcSet="/art/specimen-720.svg" />
            <img src="/art/specimen-390.svg" alt="" width={1280} height={427} fetchPriority="high" className="block h-auto w-full animate-develop" />
          </picture>
          {/* The frosted end of the slide, written on as a lab would. */}
          <div className="absolute inset-y-[6%] left-[2%] hidden w-[22%] flex-col justify-between text-ink sm:flex">
            <span className="label block text-ink">
              KASKARAA
              <br />
              INSTRUMENTS
            </span>
            <span className="label block text-ink">
              H&amp;E
              <br />4 {um}
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute top-[28.603%] left-0 aspect-square w-full border border-ink bg-white sm:top-[44.286%] sm:left-[52%] sm:w-[48%] lg:top-0 lg:left-[67.1875%] lg:w-[32.8125%]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG drawing */}
          <img src="/art/detail.svg" alt="" width={302} height={302} className="block h-full w-full animate-develop" />
        </div>

        <div aria-hidden="true">
          <Leaders box={boxes.sm} />
          <Leaders box={boxes.md} />
          <Leaders box={boxes.lg} />
        </div>
      </div>

      <figcaption className="mt-4 sm:absolute sm:top-[40.57%] sm:left-0 sm:mt-0 sm:w-[48%] lg:top-auto lg:bottom-0 lg:w-[60%]">
        <span className="label block">FIG. 1 &nbsp;H&amp;E TISSUE SECTION ON A GLASS SLIDE,<span className="whitespace-nowrap"> 4 {um}.</span></span>
        <span className="label block">MONTR&Eacute;AL &nbsp;45.50&deg; N &nbsp;73.57&deg; W</span>
      </figcaption>
    </figure>
  );
}
