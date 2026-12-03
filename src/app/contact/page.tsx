import type { Metadata } from "next";
import { COMPANY, CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from "../site";

const description = `Contact ${COMPANY} in Montreal. Investors, laboratories and universities can reach the founders by email.`;

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact | ${COMPANY}`, description, url: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <section className="wrap py-16 sm:py-24">
      <h1 className="display text-5xl sm:text-7xl">Contact</h1>
      <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">
        Write to us. We reply within a few days.
      </p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="inline-block mt-10 text-2xl sm:text-5xl font-semibold tracking-tight underline decoration-rule decoration-2 underline-offset-8 hover:text-accent hover:decoration-accent [overflow-wrap:anywhere]"
      >
        {CONTACT_EMAIL}
      </a>
      <p className="mt-10 text-lg text-ink-2">
        Or find us on{" "}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-rule hover:text-accent">
          LinkedIn
        </a>
        .
      </p>
    </section>
  );
}
