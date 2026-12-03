import Link from "next/link";
import Workflow from "./components/workflow";
import SlideArt from "./components/slide-art";
import Data from "./components/data";
import Image from "next/image";
import Draft from "./components/draft";
import { CONTACT_EMAIL, team } from "./site";

const lead = "mx-auto max-w-[58ch] text-center text-xl leading-relaxed";

export default function Home() {
  return (
    <>
      <section className="wrap pt-12 pb-10 sm:pt-20 sm:pb-14 text-center">
        <h1 className="hero-in display mx-auto max-w-[14ch] text-[3rem] sm:text-7xl lg:text-[5.75rem]">
          Cancer diagnosis still starts by hand
        </h1>
        <p className="hero-in mx-auto mt-7 max-w-[50ch] text-xl sm:text-[1.375rem] leading-snug" style={{ "--delay": "0.15s" } as React.CSSProperties}>
          Every biopsy has to become a glass slide before anyone can read it, and a person
          still makes each one by hand. We&apos;re building the machine that does it.
        </p>
      </section>

      <div className="hero-in wrap" style={{ "--delay": "0.3s" } as React.CSSProperties}>
        <SlideArt />
      </div>

      <p className="hero-in wrap mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-center text-base text-ink-2" style={{ "--delay": "0.45s" } as React.CSSProperties}>
        <span>Montreal, founded 2025</span>
        <span>District 3 Innovation Centre</span>
        <span>Concordia University</span>
        <span>Research Institute of the McGill University Health Centre</span>
        <span>Profiled in La Presse</span>
      </p>

      <section id="problem" className="wrap py-16 sm:py-24 scroll-mt-24">
        <div className={`${lead} space-y-5`} data-reveal>
          <p>
            Pathologists now read slides on a screen, and AI helps them do it. But the lab that
            makes those slides can&apos;t fill one job in five, and a bad slide means a bad
            read, for the pathologist and for the AI.
          </p>
        </div>
        <p className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#work" className="pill hover:bg-ink hover:text-paper">What we&apos;re building</a>
          <a href="#contact" className="pill border-ink bg-ink text-paper hover:bg-accent hover:border-accent">Get in touch</a>
        </p>

        <div className="mt-20 sm:mt-28">
          <Data />
        </div>
      </section>

      <section className="wrap pb-16 sm:pb-24">
        <h2 className="display mx-auto max-w-[22ch] text-center text-4xl sm:text-6xl" data-reveal>
          Every step to a diagnosis has been automated. Except one.
        </h2>
        <div className="mt-14 sm:mt-20">
          <Workflow />
        </div>
      </section>

      <section id="work" className="wrap pb-20 sm:pb-32 scroll-mt-24">
        <div className="rounded-3xl bg-tint px-6 py-14 sm:px-14 sm:py-20 text-center" data-reveal>
          <h2 className="display mx-auto max-w-[18ch] text-4xl sm:text-6xl">We&apos;re building the machine for that one</h2>
          <p className={`${lead} mt-8`}>
            It makes the slide, then checks its own work with a camera before the slide moves on.
            Nearly every pathology lab does this step by hand today, for every biopsy.
          </p>
          <p className={`${lead} mt-5`}>
            The first one is being built now. Ask, and we&apos;ll walk you through it.
          </p>
        </div>
      </section>

      <section className="on-deep bg-deep text-tint-2 pt-20 sm:pt-28">
        <div id="story" className="wrap scroll-mt-24 grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center" data-reveal>
          <div>
            <h2 className="display text-4xl sm:text-6xl text-tint">Our story</h2>
            <div className="mt-8 max-w-[52ch] space-y-5 text-xl leading-relaxed">
              <p>
                Kaskaraa Instruments was incorporated in Montreal in 2025. We work out of the
                District 3 Innovation Centre at Concordia University.
              </p>
              <p>
                There are four of us: three engineers, and one person who ran pathology labs
                for ten years.
              </p>
              <p>
                We work with the Research Institute of the McGill University Health Centre,
                where our clinical advisor is the pathologist Dr. Pierre-Olivier Fiset.
              </p>
              <Draft>Dr. Fiset and the Research Institute should agree to be named before this goes live.</Draft>
              <p>
                We also work with{" "}
                <a href="https://linktr.ee/thinkscioutreach" target="_blank" rel="noopener noreferrer" className="text-tint underline decoration-tint-2/50 hover:decoration-tint">
                  ThinkSci Outreach
                </a>{" "}
                on STEM programs in Montreal and Ottawa.
              </p>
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

        <div id="team" className="wrap mt-20 sm:mt-28 scroll-mt-24">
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
              <Draft>the pre-seed line is carried over from the current site.</Draft>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
