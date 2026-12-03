import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "../components/jsonld";
import { COMPANY, SITE_URL, team } from "../site";

const description =
  "The four founders of Kaskaraa Instruments: Nathan Aruna, Domenico Valentino, Raphael Ethier and Majed Munazzit. Three engineers and ten years of pathology lab operations.";

export const metadata: Metadata = {
  title: "Team",
  description,
  alternates: { canonical: "/team" },
  openGraph: { title: `Team | ${COMPANY}`, description, url: `${SITE_URL}/team` },
};

const people = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/team`,
  name: `Team | ${COMPANY}`,
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: team.map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.jobTitle,
    description: m.bio,
    image: `${SITE_URL}${m.image}`,
    worksFor: { "@id": `${SITE_URL}/#organization` },
  })),
};

export default function TeamPage() {
  return (
    <div className="wrap pb-24">
      <section className="py-16 sm:py-24">
        <h1 className="display text-5xl sm:text-7xl">Team</h1>
        <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">
          There are four of us, in Montreal: three engineers, and one person who ran pathology
          labs for ten years.
        </p>
      </section>
      <section className="border-t border-rule">
        {team.map((m) => (
          <article key={m.name} className="py-10 border-b border-rule grid gap-6 sm:grid-cols-[10rem_1fr] lg:grid-cols-12 lg:gap-10">
            <Image src={m.image} alt={`Portrait of ${m.name}`} width={320} height={320} className="w-40 h-40 object-cover rounded-2xl lg:col-span-2" />
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-semibold">{m.name}</h2>
              <p className="mt-1 text-ink-2">{m.role}</p>
            </div>
            <p className="sm:col-start-2 lg:col-start-auto lg:col-span-6 max-w-[65ch] text-lg leading-relaxed">{m.bio}</p>
          </article>
        ))}
      </section>
      <JsonLd data={people} />
    </div>
  );
}
