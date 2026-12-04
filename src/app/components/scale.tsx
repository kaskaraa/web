import ScaleBars from "./scale-bars";

export default function Scale() {
  return (
    <figure className="rounded-3xl bg-tint p-7 sm:p-12 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:items-end" data-reveal>
      <figcaption>
        <p className="display text-7xl sm:text-8xl text-accent tabular-nums" data-parallax="0.04">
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

      <ScaleBars />
    </figure>
  );
}
