import Workflow from "./components/workflow";
import SlideArt from "./components/slide-art";
import Data from "./components/data";
import Image from "next/image";
import Reg from "./components/reg";
import Blooms from "./components/blooms";
import { CONTACT_EMAIL, affiliations, news, team } from "./site";

const lead = "mx-auto max-w-[58ch] text-center text-xl leading-relaxed";

// Page colours, eased from one to the next as each section reaches the middle of the screen.
const TONE = {
  paper: "#f7f6f2",
  nuclear: "#e6e9f7",
  sand: "#f6ecdf",
};

export default function Home() {
  const partners = affiliations.filter((a) => a.confirmed);
  return (
    <>
      <div data-tone={TONE.paper} className="relative">
        <Blooms
          top="-6rem"
          items={[
            { c: "var(--color-eosin)", x: "-8%", y: "2%", s: "34rem", o: 0.35, t: "26s" },
            { c: "var(--color-nuclear)", x: "70%", y: "-6%", s: "30rem", o: 0.18, t: "30s", d: "-8s", dx: "-8%" },
            { c: "var(--color-collagen)", x: "48%", y: "48%", s: "22rem", o: 0.14, t: "24s", d: "-4s" },
            { c: "var(--color-dab)", x: "8%", y: "62%", s: "18rem", o: 0.12, t: "28s", d: "-12s" },
          ]}
        />
        <section id="top" className="relative wrap pt-12 pb-10 sm:pt-20 sm:pb-14 text-center">
          <h1 className="hero-in display mx-auto max-w-[17ch] text-[2.75rem] sm:text-7xl lg:text-[5.25rem]">
            Modernizing Histology Labs with Automation and AI
          </h1>
        </section>

        <div className="hero-in relative wrap" style={{ "--delay": "0.2s" } as React.CSSProperties}>
          <div className="tilt-in" data-progress="enter">
            <SlideArt />
          </div>
          <p className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 px-1 font-mono text-[0.6875rem] tracking-[0.1em] text-ink-2">
            <span>FIG. 1 &nbsp;H&amp;E TISSUE SECTION ON A GLASS SLIDE, 4 &micro;m. DRAWN IN CODE.</span>
            <span className="tabular-nums">MONTR&Eacute;AL &nbsp;45.50&deg; N &nbsp;73.57&deg; W</span>
          </p>
        </div>

        <p className="hero-in relative wrap mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-center text-base text-ink-2" style={{ "--delay": "0.4s" } as React.CSSProperties}>
          <span>Montreal, founded 2025</span>
          <span>District 3 Accelerator Program</span>
          <span>Collaborating with Concordia University</span>
        </p>
      </div>

      <div data-tone={TONE.nuclear}>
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
      </div>

      <div data-tone={TONE.paper}>
        <div className="pb-16 sm:pb-24">
          <Reg label="02 Problem" />
        </div>

        <section id="problem" className="wrap pb-16 sm:pb-24 scroll-mt-24">
          <Data />
        </section>
      </div>

      {/* The answer, on a dark field that stays in place while the colour moves under it. */}
      <div id="approach" data-progress="pin" className="relative h-[170vh] bg-deep scroll-mt-0">
        <section className="on-deep sticky top-0 flex h-screen items-center overflow-hidden text-tint-2">
          <div className="approach-field absolute inset-0">
            <Blooms
              blur="90px"
              items={[
                { c: "var(--color-accent)", x: "-10%", y: "-20%", s: "48rem", o: 0.9, t: "26s" },
                { c: "var(--color-eosin-deep)", x: "55%", y: "35%", s: "40rem", o: 0.75, t: "22s", d: "-6s", dx: "-10%" },
                { c: "var(--color-nuclear)", x: "60%", y: "-25%", s: "34rem", o: 0.8, t: "30s", d: "-12s" },
                { c: "var(--color-collagen)", x: "5%", y: "60%", s: "26rem", o: 0.45, t: "24s", d: "-3s", dy: "-10%" },
              ]}
            />
          </div>
          <div className="approach-copy relative wrap text-center">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-tint-2">03 Approach</p>
            <h2 className="display mx-auto mt-6 max-w-[16ch] text-5xl sm:text-7xl lg:text-8xl text-paper">
              Automation that raises the standard.
            </h2>
            <p className="mx-auto mt-10 max-w-[52ch] text-xl sm:text-2xl leading-relaxed text-tint">
              We&apos;re developing an automated solution for the histology lab, designed to fit the
              workflows, consumables and teams labs already have. It takes on repetitive,
              hands-on work and delivers consistent, high-quality results on every specimen.
            </p>
          </div>
        </section>
      </div>

      <div data-tone={TONE.sand}>
        <div className="pt-20 sm:pt-28 pb-16 sm:pb-24">
          <Reg label="04 Why now" />
        </div>

        <section id="why" className="wrap pb-20 sm:pb-32 scroll-mt-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
              <span aria-hidden="true" className="mb-6 block h-1.5 w-16 rounded-full bg-gradient-to-r from-dab via-eosin-deep to-accent" />
              <h2 className="display text-4xl sm:text-5xl" data-reveal>
                Digital pathology raised the bar for every slide.
              </h2>
            </div>
            <div className="lg:col-span-7 max-w-[62ch] space-y-6 text-xl sm:text-2xl leading-relaxed" data-reveal>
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
              <p className="text-accent">
                The workforce gap, rising case volume and the shift to digital all meet at the
                same step, and they make it the next part of the lab to automate.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="on-deep relative overflow-hidden bg-deep text-tint-2 pt-14 sm:pt-20">
        <Blooms
          blur="110px"
          items={[
            { c: "var(--color-accent)", x: "60%", y: "-4%", s: "36rem", o: 0.5, t: "28s" },
            { c: "var(--color-eosin-deep)", x: "-12%", y: "40%", s: "30rem", o: 0.28, t: "32s", d: "-10s" },
          ]}
        />
        <div className="relative pb-14 sm:pb-20">
          <Reg label="05 Team" dark />
        </div>
        <div id="team" className="relative wrap scroll-mt-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center" data-reveal>
            <div>
              <h2 className="display text-4xl sm:text-6xl text-tint">Engineers and a lab insider, building together.</h2>
              <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">
                Kaskaraa brings together three engineers and a pathology lab operator. Between
                us we cover the hardware, the software and the bench where it all has to work.
              </p>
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

          <ul className="mt-20 sm:mt-28 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={m.name} className="rise" data-reveal style={{ "--delay": `${i * 0.1}s` } as React.CSSProperties}>
                <div className="lift overflow-hidden rounded-3xl bg-tint-2/10">
                  <Image
                    src={m.image}
                    alt={`Portrait of ${m.name}`}
                    width={900}
                    height={900}
                    className="aspect-square w-full object-cover"
                    sizes="(min-width: 1024px) 17rem, (min-width: 640px) 45vw, 100vw"
                  />
                </div>
                <h3 className="mt-6 text-2xl font-light leading-tight text-tint">{m.name}</h3>
                <p className="mt-2 pb-5 border-b border-tint-2/40">{m.role}</p>
                <p className="mt-5 text-base leading-relaxed">{m.bio}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pt-24 sm:pt-32 pb-12 sm:pb-16">
          <Reg label="06 Affiliations" dark />
        </div>
        <div id="affiliations" className="relative wrap scroll-mt-24">
          <ul className="grid gap-4 md:grid-cols-2">
            {partners.map((a, i) => (
              <li key={a.name} className="rise" data-reveal style={{ "--delay": `${i * 0.12}s` } as React.CSSProperties}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lift group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-tint-2/20 bg-tint-2/[0.06] p-8 sm:p-10 hover:border-tint-2/40"
                >
                  <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${i % 2 ? "bg-collagen" : "bg-eosin"}`} />
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-tint-2">{a.role}</span>
                  <span className="mt-10 display text-4xl sm:text-5xl text-tint group-hover:text-paper">{a.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div id="contact" className="relative wrap py-20 sm:py-28 scroll-mt-0">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-eosin-tint text-ink px-6 py-16 sm:py-24 text-center" data-reveal>
            <Blooms
              items={[
                { c: "var(--color-eosin)", x: "-10%", y: "-30%", s: "26rem", o: 0.45, t: "20s" },
                { c: "var(--color-nuclear)", x: "70%", y: "40%", s: "24rem", o: 0.16, t: "26s", d: "-8s" },
              ]}
            />
            <h2 className="relative display text-5xl sm:text-7xl">Get in touch</h2>
            <p className="relative mx-auto mt-6 max-w-[46ch] text-xl leading-relaxed">
              Ask, and we&apos;ll walk you through what we&apos;re building. If you work in a
              histology lab, we&apos;d like to hear from you too.
            </p>
            <p className="relative mt-9 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${CONTACT_EMAIL}`} className="pill border-ink bg-ink text-paper hover:bg-accent hover:border-accent !normal-case !tracking-normal !text-base">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>

        {/* News: the one part of the site that changes often. Edit `news` in site.ts. */}
        <div className="ticker-wrap relative overflow-hidden border-y border-tint-2/20 bg-accent py-4 text-paper" aria-label="News">
          <ul className="ticker font-mono text-sm tracking-[0.06em]">
            {[...news, ...news].map((n, i) => (
              <li key={i} aria-hidden={i >= news.length} className="flex shrink-0 items-center gap-4 px-8 whitespace-nowrap">
                <span className="text-tint-2 tabular-nums">{n.date}</span>
                <span>{n.text}</span>
                <span aria-hidden="true" className="ml-8 h-1.5 w-1.5 rounded-full bg-eosin" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
