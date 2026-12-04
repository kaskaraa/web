import Link from "next/link";
import Workflow from "./components/workflow";
import SlideArt from "./components/slide-art";
import Data from "./components/data";
import Image from "next/image";
import Draft from "./components/draft";
import Reg from "./components/reg";
import { CONTACT_EMAIL, team } from "./site";

const lead = "mx-auto max-w-[58ch] text-center text-xl leading-relaxed";

export default function Home() {
  return (
    <>
      <section id="top" className="wrap pt-12 pb-10 sm:pt-20 sm:pb-14 text-center">
        <h1 className="hero-in display mx-auto max-w-[17ch] text-[2.75rem] sm:text-7xl lg:text-[5.25rem]">
          Modernizing Histology Labs with Automation and AI
        </h1>
      </section>

      <div className="hero-in wrap" style={{ "--delay": "0.2s" } as React.CSSProperties}>
        <SlideArt />
        <p className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 px-1 font-mono text-[0.6875rem] tracking-[0.1em] text-ink-2">
          <span>FIG. 1 &nbsp;H&amp;E TISSUE SECTION ON A GLASS SLIDE, 4 &micro;m. DRAWN IN CODE.</span>
          <span className="tabular-nums">MONTR&Eacute;AL &nbsp;45.50&deg; N &nbsp;73.57&deg; W</span>
        </p>
      </div>

      <p className="hero-in wrap mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-center text-base text-ink-2" style={{ "--delay": "0.4s" } as React.CSSProperties}>
        <span>Montreal, founded 2025</span>
        <span>Research Institute of the McGill University Health Centre</span>
        <span>Profiled in La Presse</span>
      </p>
      <div className="wrap mt-3 text-center">
        <Draft>this line (Research Institute, La Presse) is on the list for the sync with Majed.</Draft>
      </div>

      <div className="mt-14 sm:mt-20">
        <Reg label="01 Journey" />
      </div>

      <section id="journey" className="wrap py-16 sm:py-24 scroll-mt-24">
        <h2 className="display text-center text-4xl sm:text-6xl" data-reveal>From patient to diagnosis</h2>
        <p className={`${lead} mt-8`} data-reveal>
          Nearly every cancer diagnosis passes through a histology lab. Before a pathologist can
          make a diagnosis, each tissue sample moves through a chain of stages, carried out by
          skilled medical technologists.
        </p>
        <div className="mt-14 sm:mt-20">
          <Workflow />
        </div>
      </section>

      <div className="pb-16 sm:pb-24">
        <Reg label="02 Problem" />
      </div>

      <section id="problem" className="wrap pb-16 sm:pb-24 scroll-mt-24">
        <Data />
      </section>

      <div className="pb-16 sm:pb-24">
        <Reg label="03 Approach" />
      </div>

      <section id="approach" className="wrap pb-16 sm:pb-24 scroll-mt-24">
        <div className="rounded-3xl bg-tint px-6 py-14 sm:px-14 sm:py-20 text-center" data-reveal>
          <h2 className="display mx-auto max-w-[18ch] text-4xl sm:text-6xl">We&apos;re building the machine for that step</h2>
          <p className={`${lead} mt-8`}>
            It makes the slide, then checks its own work with a camera before the slide moves on.
            Nearly every pathology lab does this step by hand today, for every biopsy.
          </p>
          <p className={`${lead} mt-5`}>
            The first one is being built now. Ask, and we&apos;ll walk you through it.
          </p>
          <div className="mt-6">
            <Draft>Majed proposes a different heading and paragraph here. On the list for the sync.</Draft>
          </div>
        </div>
      </section>

      <div className="pb-16 sm:pb-24">
        <Reg label="04 Why now" />
      </div>

      <section id="why" className="wrap pb-20 sm:pb-32 scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 className="display text-4xl sm:text-5xl lg:col-span-5" data-reveal data-parallax="0.05">
            Digital pathology raised the bar for every slide.
          </h2>
          <div className="lg:col-span-7 max-w-[62ch] space-y-5 text-xl leading-relaxed" data-reveal>
            <p>
              As labs move to whole-slide imaging and AI-assisted review, the slide is no longer
              just something a pathologist looks at. It is the input every scanner and algorithm
              depends on. Variation that a trained eye could work around becomes rescans, failed
              analyses and delays. Labs are investing heavily downstream, but the slide itself
              is still made by hand.
            </p>
            <p>
              The workforce gap, rising case volume and the shift to digital all meet at the
              same step, and they make it the next part of the lab to automate.
            </p>
          </div>
        </div>
      </section>

      <section className="on-deep bg-deep text-tint-2 pt-14 sm:pt-20">
        <div className="pb-14 sm:pb-20">
          <Reg label="05 Team" dark />
        </div>
        <div id="team" className="wrap scroll-mt-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center" data-reveal>
            <div>
              <h2 className="display text-4xl sm:text-6xl text-tint">Engineers and a lab insider, building together.</h2>
              <div className="mt-8 max-w-[52ch] space-y-5 text-xl leading-relaxed">
                <p>
                  Kaskaraa brings together three engineers and a pathology lab operator. Between
                  us we cover the hardware, the software and the bench where it all has to work.
                </p>
                <p>
                  We work with the Research Institute of the McGill University Health Centre,
                  where our clinical advisor is the pathologist Dr. Pierre-Olivier Fiset.
                </p>
                <Draft>naming Dr. Fiset and the Research Institute is on the list for the sync with Majed.</Draft>
              </div>
            </div>
            <Image
              src="/images/team-lab.jpg"
              alt="The four Kaskaraa founders standing in a histology laboratory"
              width={1500}
              height={2000}
              className="w-full aspect-[4/3] object-cover object-[center_38%] rounded-3xl"
              sizes="(min-width: 1024px) 36rem, 100vw"
            />
          </div>

          <div className="mt-20 sm:mt-28" />
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name} data-reveal style={{ "--delay": `${team.indexOf(m) * 0.1}s` } as React.CSSProperties}>
                <h3 className="text-2xl font-light leading-tight text-tint">{m.name}</h3>
                <p className="mt-2 pb-5 border-b border-tint-2/40">{m.role}</p>
                <p className="mt-5 text-base leading-relaxed">{m.bio}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center">
            <Link href="/team" className="pill text-tint hover:bg-tint hover:text-deep hover:border-tint">Meet the team</Link>
          </p>
        </div>

        <div id="contact" className="wrap py-20 sm:py-28 scroll-mt-0">
          <div className="rounded-[2.5rem] bg-tint text-ink px-6 py-16 sm:py-24 text-center" data-reveal>
            <h2 className="display text-5xl sm:text-7xl">Get in touch</h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-xl leading-relaxed">
              We&apos;re raising a pre-seed round. Ask, and we&apos;ll send the deck. If you work
              in a histology lab, we&apos;d like to hear from you too.
            </p>
            <p className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${CONTACT_EMAIL}`} className="pill border-ink bg-ink text-paper hover:bg-accent hover:border-accent !normal-case !tracking-normal !text-base">
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="mt-6">
              <Draft>Majed&apos;s version drops the pre-seed line. On the list for the sync.</Draft>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
