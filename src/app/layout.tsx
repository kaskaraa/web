import type { Metadata, Viewport } from "next";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import JsonLd from "./components/jsonld";
import { ALTERNATE_TYPES, COMPANY, CONTACT_EMAIL, DESCRIPTION, LINKEDIN_URL, OG_BASE, SITE_URL, TAGLINE, TWITTER_BASE, team } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY} | Modernizing histology labs with automation and AI`,
    template: `%s | ${COMPANY}`,
  },
  description: DESCRIPTION,
  applicationName: COMPANY,
  category: "Medical technology",
  keywords: [
    "Kaskaraa",
    "Kaskaraa Instruments",
    "histology automation",
    "pathology lab automation",
    "histopathology workflow",
    "slide preparation",
    "digital pathology",
    "laboratory instruments",
    "Montreal medtech startup",
  ],
  alternates: {
    canonical: "/",
    types: ALTERNATE_TYPES,
  },
  openGraph: {
    ...OG_BASE,
    title: `${COMPANY}: ${TAGLINE}`,
    description: DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    ...TWITTER_BASE,
    title: `${COMPANY}: ${TAGLINE}`,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = { themeColor: "#f3f4f3" };

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY,
      legalName: "Kaskaraa Instruments Inc.",
      alternateName: "Kaskaraa",
      url: SITE_URL,
      logo: `${SITE_URL}/images/Kaskaraa.png`,
      description: DESCRIPTION,
      slogan: TAGLINE,
      foundingDate: "2025",
      foundingLocation: { "@type": "Place", name: "Montreal, Quebec, Canada" },
      address: { "@type": "PostalAddress", addressLocality: "Montreal", addressRegion: "QC", addressCountry: "CA" },
      email: CONTACT_EMAIL,
      contactPoint: { "@type": "ContactPoint", contactType: "Investor and partnership inquiries", email: CONTACT_EMAIL },
      sameAs: [LINKEDIN_URL],
      knowsAbout: [
        "Histology",
        "Histopathology",
        "Anatomical pathology",
        "Laboratory automation",
        "Slide preparation",
        "Digital pathology",
      ],
      memberOf: { "@type": "Organization", name: "District 3 Innovation Centre, Concordia University", url: "https://www.district3.co" },
      founder: team.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.jobTitle,
        description: m.bio,
        worksFor: { "@id": `${SITE_URL}/#organization` },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: COMPANY,
      description: DESCRIPTION,
      inLanguage: "en-CA",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" suppressHydrationWarning>
      <head>
        {/* Before paint: CSS switches the progressive layouts on `.js`, so nothing jumps. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:text-paper focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-grow w-full">{children}</main>
        <Footer />
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
