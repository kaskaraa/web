import type { Metadata } from "next";
import JsonLd from "../components/jsonld";
import EmailLink from "../components/email-link";
import Scale from "../components/scale";
import { ALTERNATE_TYPES, COMPANY, OG_BASE, SITE_URL, TWITTER_BASE, faq } from "../site";

const description =
  "Plain facts about Kaskaraa Instruments: what the company does, where it is based, who founded it, its stage and how to get in touch.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about", types: ALTERNATE_TYPES },
  openGraph: { ...OG_BASE, title: `About | ${COMPANY}`, description, url: `${SITE_URL}/about` },
  twitter: { ...TWITTER_BASE, title: `About | ${COMPANY}`, description },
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
    title: "Accelerator",
    name: "District 3",
    text: "We are part of the District 3 Accelerator Program in Montreal.",
  },
  {
    title: "University",
    name: "Concordia University",
    text: "We collaborate with Concordia University.",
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
      <section className="wrap pt-8 pb-4 lg:pt-22 lg:pb-8">
        <div className="grid12">
          <h1 className="col-span-4 text-display-sm lg:col-[1/9] lg:text-display">
            A small team on one hard problem
          </h1>
          <p className="col-span-4 mt-8 max-w-lead text-lead-sm lg:col-[1/8] lg:text-lead">
            Kaskaraa Instruments builds the machine that makes the glass slide behind a cancer
            diagnosis. Here is who we are and where we stand.
          </p>
        </div>
      </section>

      <Scale />

      <section className="section wrap">
        <div className="grid12">
          <h2 className="col-span-4 text-h2-sm lg:col-[1/7] lg:text-h2">Why &ldquo;Kaskaraa&rdquo;</h2>
          <p className="col-span-4 mt-6 max-w-measure lg:col-[1/8]">
            The kaskara is a long, straight-bladed sword from Sudan and the central Sahel. We
            took the name because everything we build comes down to precision.
          </p>
        </div>
        <picture>
          <source media="(min-width: 768px)" srcSet="/art/sword.svg" />
          <img
            src="/art/sword-sm.svg"
            alt="Line drawing of a kaskara, a long straight sword"
            width={1200}
            height={150}
            className="mt-16 block h-auto w-full"
          />
        </picture>
      </section>

      <section className="section wrap">
        <h2 className="text-h2-sm lg:text-h2">Who we work with</h2>
        <ul className="mt-12 border-t border-rule">
          {around.map((a) => (
            <li key={a.title} className="grid12 items-baseline gap-y-2 py-8">
              <p className="label col-span-4 lg:col-[1/4]">{a.title}</p>
              <h3 className="col-span-4 text-h3 lg:col-[4/8]">{a.name}</h3>
              <p className="col-span-4 max-w-measure lg:col-[8/13]">{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap grid12">
        <h2 className="col-span-4 text-h2-sm lg:sticky lg:top-28 lg:col-[1/5] lg:self-start lg:text-h2">Questions we get</h2>
        <div className="col-span-4 mt-10 border-t border-rule lg:col-[5/13] lg:mt-0">
          {faq
            .filter((f) => !skip.includes(f.q))
            .map((f, i) => (
              <details key={f.q} className="group border-b border-rule" open={i === 0}>
                <summary className="group/q flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-6 text-h3 [&::-webkit-details-marker]:hidden">
                  <span className="underline decoration-transparent decoration-1 underline-offset-[0.18em] transition-[text-decoration-color] duration-[var(--dur-hover)] ease-out group-hover/q:decoration-current">
                    {f.q}
                  </span>
                  <span aria-hidden="true" className="relative mt-[0.3em] block size-5 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-5 bg-ink" />
                    <span className="absolute left-1/2 top-0 h-5 w-px bg-ink transition-transform duration-[var(--dur-hover)] ease-out group-open:rotate-90" />
                  </span>
                </summary>
                <p className="max-w-measure pb-8">{f.a}</p>
              </details>
            ))}
        </div>
      </section>

      <section className="section wrap grid12">
        <h2 className="col-span-4 text-h2-sm lg:col-[1/7] lg:text-h2">Get in touch</h2>
        <p className="col-span-4 mt-6 max-w-measure lg:col-[1/7]">
          Ask, and we&apos;ll walk you through it. If you work in a histology lab, we&apos;d like to hear from you too.
        </p>
        <p className="col-span-4 mt-10 lg:col-[1/13]">
          <EmailLink />
        </p>
      </section>

      <JsonLd data={faqData} />
    </>
  );
}
