import type { Metadata } from "next";
import JsonLd from "../components/jsonld";
import Draft from "../components/draft";
import Scale from "../components/scale";
import { COMPANY, CONTACT_EMAIL, SITE_URL, faq } from "../site";

const description =
  "Plain facts about Kaskaraa Instruments: what the company does, where it is based, who founded it, its stage and how to get in touch.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `About | ${COMPANY}`, description, url: `${SITE_URL}/about` },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/about#faq`,
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const around: { title: string; name: string; text: string }[] = [
  {
    title: "Clinical research",
    name: "Research Institute of the McGill University Health Centre",
    text: "Dr. Pierre-Olivier Fiset, pathologist, is our clinical advisor.",
  },
  {
    title: "Home",
    name: "District 3 Innovation Centre",
    text: "The startup incubator at Concordia University in Montreal, where we build and test.",
  },
  {
    title: "Outreach",
    name: "ThinkSci Outreach",
    text: "We run STEM programs with them for students in Montreal and Ottawa.",
  },
];

// The questions that are not already answered by the sections above.
const skip = ["What does the name Kaskaraa mean?"];

export default function AboutPage() {
  return (
    <>
      <section className="wrap pt-12 pb-12 sm:pt-20 sm:pb-16 text-center">
        <h1 className="hero-in display mx-auto max-w-[14ch] text-[3rem] sm:text-7xl lg:text-[5.75rem]">
          A small team on one hard problem
        </h1>
        <p className="hero-in mx-auto mt-7 max-w-[48ch] text-xl sm:text-[1.375rem] leading-snug" style={{ "--delay": "0.15s" } as React.CSSProperties}>
          Kaskaraa Instruments builds the machine that makes the glass slide behind a cancer
          diagnosis. Here is who we are and where we stand.
        </p>
      </section>

      <section className="wrap">
        <Scale />
        <p className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-center text-base text-ink-2" data-reveal>
          <span>Incorporated in Montreal, 2025</span>
          <span>Four founders</span>
          <span>First machine being built</span>
          <span>Raising a pre-seed round</span>
        </p>
      </section>

      <section className="wrap py-16 sm:py-24">
        <div className="rounded-3xl border border-ink/25 bg-white/60 overflow-hidden" data-reveal>
          <div className="px-6 pt-12 sm:px-14 sm:pt-16 text-center">
            <h2 className="display text-4xl sm:text-6xl">Why &ldquo;Kaskaraa&rdquo;</h2>
            <p className="mx-auto mt-6 max-w-[52ch] text-xl leading-relaxed">
              The kaskara is a long, straight-bladed sword from Sudan and the central Sahel. We
              took the name because everything we build comes down to precision.
            </p>
          </div>
          <svg viewBox="0 0 1200 150" className="mt-10 w-full h-auto" role="img" aria-label="Line drawing of a kaskara, a long straight sword">
            <g fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
              <path className="blade" pathLength="1" d="M250 62 L1090 62 L1150 75 L1090 88 L250 88 Z" />
              <path className="blade" pathLength="1" d="M250 75 L980 75" strokeWidth="1" />
              <path className="blade" pathLength="1" d="M236 28 L250 28 L250 122 L236 122 Z" />
              <path className="blade" pathLength="1" d="M236 66 L120 66 L120 84 L236 84 Z" />
              <circle className="blade" pathLength="1" cx="98" cy="75" r="22" />
            </g>
          </svg>
          <div className="h-10 sm:h-14" />
        </div>
      </section>

      <section className="on-deep bg-deep text-tint-2 py-20 sm:py-28">
        <div className="wrap">
          <h2 className="display text-center text-4xl sm:text-6xl text-tint" data-reveal>Who we work with</h2>
          <ul className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {around.map((a, i) => (
              <li key={a.title} data-reveal style={{ "--delay": `${i * 0.1}s` } as React.CSSProperties}>
                <p className="pb-4 border-b border-tint-2/40">{a.title}</p>
                <h3 className="mt-5 text-2xl font-light leading-tight text-tint">{a.name}</h3>
                <p className="mt-3 text-lg leading-relaxed">{a.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Draft>Dr. Fiset and the Research Institute should agree to be named before launch.</Draft>
          </div>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2 className="display text-center text-4xl sm:text-6xl" data-reveal>Questions we get</h2>
        <div className="mx-auto mt-12 max-w-4xl border-t border-ink/30">
          {faq
            .filter((f) => !skip.includes(f.q))
            .map((f, i) => (
              <details key={f.q} className="group border-b border-ink/30" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-2xl sm:text-3xl font-light leading-tight [&::-webkit-details-marker]:hidden hover:text-accent">
                  {f.q}
                  <span aria-hidden="true" className="relative block h-5 w-5 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-5 bg-current" />
                    <span className="absolute left-1/2 top-0 h-5 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-8 text-xl leading-relaxed">{f.a}</p>
              </details>
            ))}
        </div>
      </section>

      <section className="wrap pb-20 sm:pb-28">
        <div className="rounded-[2.5rem] bg-tint px-6 py-16 sm:py-24 text-center" data-reveal>
          <h2 className="display text-5xl sm:text-7xl">Get in touch</h2>
          <p className="mx-auto mt-6 max-w-[46ch] text-xl leading-relaxed">
            We&apos;re raising a pre-seed round. Ask, and we&apos;ll send the deck.
          </p>
          <p className="mt-9">
            <a href={`mailto:${CONTACT_EMAIL}`} className="pill border-ink bg-ink text-paper hover:bg-accent hover:border-accent !normal-case !tracking-normal !text-base">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      <JsonLd data={faqData} />
    </>
  );
}
