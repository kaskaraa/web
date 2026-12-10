import type { Metadata } from "next";
import EmailLink from "../components/email-link";
import { ALTERNATE_TYPES, COMPANY, LINKEDIN_URL, OG_BASE, SITE_URL, TWITTER_BASE } from "../site";

const description = `Contact ${COMPANY} in Montreal. Investors, laboratories and universities can reach the founders by email.`;

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact", types: ALTERNATE_TYPES },
  openGraph: { ...OG_BASE, title: `Contact | ${COMPANY}`, description, url: `${SITE_URL}/contact` },
  twitter: { ...TWITTER_BASE, title: `Contact | ${COMPANY}`, description },
};

export default function ContactPage() {
  return (
    <section className="section wrap pt-8 lg:pt-22">
      <h1 className="text-display-sm lg:text-display">Contact</h1>
      <p className="mt-8 max-w-lead text-lead-sm lg:text-lead">Write to us. We reply within a few days.</p>
      <p className="mt-12">
        <EmailLink />
      </p>
      <p className="mt-12 text-ink-2">
        Or find us on{" "}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link py-3 text-ink">
          LinkedIn
        </a>
        .
      </p>
    </section>
  );
}
