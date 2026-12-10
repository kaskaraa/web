import ScaleBars from "./scale-bars";

export default function Scale() {
  return (
    <figure className="section wrap grid12">
      <figcaption className="col-span-4 lg:col-[1/6]">
        <p className="text-figure-sm lg:text-figure">
          4<span className="text-h2-sm lg:text-h2"> &micro;m</span>
        </p>
        <h2 className="mt-6 text-h2-sm">The slice on a slide is thinner than a single blood cell</h2>
        <p className="mt-5 max-w-measure">
          Four thousandths of a millimetre. A little too thick and the cells pile up and hide
          each other. A little too thin and the tissue tears. Today a person does this by
          hand, slide after slide, all day.
        </p>
      </figcaption>

      <div className="col-span-4 mt-12 lg:col-[7/13] lg:mt-0 lg:self-end">
        <ScaleBars />
      </div>

      <p className="col-span-4 mt-10 flex flex-wrap gap-x-8 gap-y-2 lg:col-[1/13]">
        <span className="label">Incorporated in Montreal, 2025</span>
        <span className="label">Four founders</span>
      </p>
    </figure>
  );
}
