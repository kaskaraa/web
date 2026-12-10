import Workflow from "./components/workflow";
import SlideArt from "./components/slide-art";
import Data from "./components/data";
import EmailLink from "./components/email-link";
import Image from "next/image";
import { affiliations, news, team } from "./site";

export default function Home() {
  const partners = affiliations.filter((a) => a.confirmed);
  return (
    <>
      <section id="top" className="wrap pt-8 pb-12 lg:pt-22 lg:pb-20">
        <div className="grid12">
          <h1 className="col-span-4 text-display-sm lg:col-[1/13] lg:text-display">
            Modernizing Histology Labs <span className="lg:block">with Automation and AI</span>
          </h1>
        </div>
        <div className="mt-8 lg:mt-14">
          <SlideArt />
        </div>
      </section>

      <section id="journey" className="section">
        <Workflow>
          <h2 className="text-h2-sm lg:text-h2">From patient to diagnosis</h2>
          <p className="mt-6 max-w-measure">
            Nearly every cancer diagnosis passes through a histology lab. Before a pathologist can
            make a diagnosis, each tissue sample moves through a chain of stages, carried out by
            skilled medical technologists.
          </p>
        </Workflow>
      </section>

      <section id="problem" className="section wrap">
        <Data />
      </section>

      {/* The one dark beat: the answer, stated once, after the evidence. */}
      <section id="approach" className="on-dark relative overflow-hidden py-(--spacing-beat-sm) lg:py-(--spacing-beat)">
        {/* The same section before the stain: paper dots on ink, faint and still. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG drawing */}
        <img src="/art/unstained.svg" alt="" aria-hidden="true" width={1440} height={796} loading="lazy" className="pointer-events-none absolute inset-0 size-full object-cover opacity-[0.11]" />
        <div className="wrap grid12 relative">
          <h2 className="col-span-4 text-display-sm lg:col-[1/9] lg:text-display">
            Automation that raises the standard.
          </h2>
          <p className="col-span-4 mt-10 text-lead-sm lg:col-[6/12] lg:mt-16 lg:text-lead">
            We&apos;re developing an automated solution for the histology lab, designed to fit the
            workflows, consumables and teams labs already have. It takes on repetitive,
            hands-on work and delivers consistent, high-quality results on every specimen.
          </p>
        </div>
      </section>

      <section id="why" className="section wrap grid12">
        <h2 className="col-span-4 text-h2-sm lg:sticky lg:top-28 lg:col-[1/6] lg:self-start lg:text-h2">
          Digital pathology <span className="whitespace-nowrap">raised the bar</span>
          <span className="text-ink-2 lg:block"> for every slide.</span>
        </h2>
        <div className="col-span-4 mt-6 max-w-measure space-y-6 lg:col-[7/13] lg:mt-0">
          <p>
            As labs move to whole-slide imaging and AI-assisted review, the slide is no longer
            just something a pathologist looks at. It is the input every scanner and algorithm
            depends on.
          </p>
          <p>
            Variation that a trained eye could work around becomes rescans, failed analyses and
            delays. Labs are investing heavily downstream, but the slide itself is still made
            by hand.
          </p>
          <p className="font-demi">
            The workforce gap, rising case volume and the shift to digital all meet at the
            same step, and they make it the next part of the lab to automate.
          </p>
        </div>
      </section>

      <section id="team" className="section wrap pb-0">
        <div className="grid12">
          <h2 className="col-span-4 text-h2-sm lg:col-[1/9] lg:text-h2">
            Engineers and a lab insider,<span className="text-ink-2 lg:block"> building together.</span>
          </h2>
          <p className="col-span-4 mt-6 max-w-measure lg:col-[1/8]">
            Kaskaraa brings together three engineers and a pathology lab operator. Between
            us we cover the hardware, the software and the bench where it all has to work.
          </p>
        </div>
        <Image
          src="/images/team-lab-wide.jpg"
          alt="The four Kaskaraa founders standing in a histology laboratory"
          width={1500}
          height={938}
          className="mt-16 block h-auto w-full"
          sizes="(min-width: 1344px) 1280px, calc(100vw - 2 * var(--pad))"
        />
        <ul className="mt-16 space-y-2">
          {team.map((m) => (
            <li
              key={m.name}
              className="grid grid-cols-[7.5rem_1fr] gap-x-4 py-8 lg:grid-cols-12 lg:gap-x-6"
            >
              <Image
                src={`/images/team/mono/${m.image.split("/").pop()!.replace(".png", ".jpg")}`}
                alt={`Portrait of ${m.name}`}
                width={480}
                height={600}
                className="aspect-[4/5] w-full object-cover lg:col-[1/3]"
                sizes="190px"
              />
              <div className="lg:col-[3/7]">
                <h3 className="text-h3">{m.name}</h3>
                <p className="mt-2 text-ink-2">{m.role}</p>
              </div>
              <p className="col-span-2 mt-4 max-w-measure lg:col-[7/13] lg:mt-0">{m.bio}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="affiliations" className="wrap pt-8 pb-12 lg:pt-12 lg:pb-20">
        <ul className="border-t border-rule">
          {partners.map((a) => (
            <li key={a.name}>
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid12 min-h-11 items-baseline gap-y-2 py-8"
              >
                <span className="label col-span-4 lg:col-[1/4]">{a.role}</span>
                <span className="link col-span-4 w-fit text-h3 group-hover:decoration-current group-hover:decoration-2 lg:col-[4/13]">
                  {a.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="section wrap grid12 lg:grid-rows-[auto_auto_1fr]">
        <h2 className="col-span-4 text-h2-sm lg:col-[1/8] lg:text-h2">Get in touch</h2>
        <p className="col-span-4 mt-6 max-w-measure lg:col-[1/8]">
          Ask, and we&apos;ll walk you through what we&apos;re building. If you work in a
          histology lab, we&apos;d like to hear from you too.
        </p>
        <p className="col-span-4 mt-10 lg:col-[1/9]">
          <EmailLink />
        </p>

        {/* News: the one part of the site that changes often. Edit `news` in site.ts. Beside the heading on lg. */}
        <section aria-label="News" className="col-span-4 mt-20 lg:col-[9/13] lg:row-[1/4] lg:mt-0 lg:self-start">
          <ol className="border-l border-ink-2">
            {news.map((n, i) => (
              <li key={i} className="relative grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 py-4 pl-6">
                <span aria-hidden="true" className="tick" />
                <span className="text-small text-ink-2">{n.date}</span>
                <span>{n.text}</span>
              </li>
            ))}
          </ol>
        </section>
      </section>
    </>
  );
}
