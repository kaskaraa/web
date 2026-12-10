// One place for site-wide facts: pages, structured data and /llms.txt read from here.
export const SITE_URL = "https://kaskaraa.com";
export const COMPANY = "Kaskaraa Instruments";
export const TAGLINE = "Modernizing histology labs with automation and AI.";
export const SUMMARY =
  "Every biopsy has to become a glass slide before anyone can read it, and a person still makes each one by hand. Kaskaraa Instruments is building the machine that does it.";
export const DESCRIPTION =
  "Kaskaraa Instruments is a Montreal company, founded in 2025, building laboratory instruments that automate manual slide preparation in histology and pathology labs.";

// A page that sets its own openGraph replaces the site-wide one, image included: spread this in.
export const OG_BASE = {
  siteName: COMPANY,
  type: "website" as const,
  locale: "en_CA",
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${COMPANY}: ${TAGLINE}` }],
};

export const TWITTER_BASE = {
  card: "summary_large_image" as const,
  images: [{ url: "/opengraph-image", alt: `${COMPANY}: ${TAGLINE}` }],
};

export const ALTERNATE_TYPES = {
  "text/plain": `${SITE_URL}/llms.txt`,
};

export const CONTACT_EMAIL = "info@kaskaraa.com"; // alias to the four founders
export const LINKEDIN_URL = "https://www.linkedin.com/company/106752688";

// Draft markers and empty slots show while developing and are left out of the production build.
export const SHOW_DRAFT_MARKS = process.env.NODE_ENV !== "production";

export const team = [
  {
    name: "Nathan Aruna",
    role: "Founder. Research and development.",
    jobTitle: "Founder, Research and Development",
    image: "/images/team/Nathan.png",
    bio: "Nathan leads research and development with a focus on electronics design and machine mapping. He is an electrical engineering student at the University of Ottawa and has presented his robotics research at international STEM conferences around the world.",
  },
  {
    name: "Domenico Valentino",
    role: "Founder. Software and electrical.",
    jobTitle: "Founder, Software and Electrical",
    image: "/images/team/Domenico.png",
    bio: "Domenico leads software and electrical: the interface, the controls and the imaging. He studies computer engineering at McGill University. Before Kaskaraa he led the programmers on FIRST Robotics teams 3990 and 9406 and wrote most of the software and firmware for OverCue, a set of tools for DJ hardware.",
  },
  {
    name: "Raphael Ethier",
    role: "Founder. Hardware Development.",
    jobTitle: "Founder, Hardware",
    image: "/images/team/Raphael.png",
    bio: "Raphael leads hardware and mechanical design. He is an aerospace engineering student at Montreal Polytechnic University who came up through competitive robotics, where he mentored young students into capable innovators.",
  },
  {
    name: "Majed Munazzit",
    role: "Founder. Business and clinical development.",
    jobTitle: "Founder, Business and Clinical Development",
    image: "/images/team/Majed.png",
    bio: "Majed spent ten years in pathology laboratory operations, moving from medical technologist to lab manager to digital pathology project lead, and has run digital pathology and AI imaging deployments at hospitals across North America. He keeps the instrument pointed at what labs need and what regulators will accept.",
  },
];

// Plain questions and answers. Shown on the page and published as structured data,
// so search engines and AI assistants can quote them. Facts only.
export const faq: { q: string; a: string }[] = [
  {
    q: "What does Kaskaraa Instruments do?",
    a: "We build laboratory instruments for histology and pathology labs. Our first instrument makes the slide that is still made by hand today, and checks its own work with a camera before the slide moves on to the scanner and the pathologist.",
  },
  {
    q: "What problem is Kaskaraa working on?",
    a: "Almost every cancer diagnosis depends on a glass slide of tissue. Tissue processing, staining and scanning are automated, and pathologists now read slides digitally with AI assistance, but the slide itself is still prepared by hand. About 2.1 million new cancer cases are projected in the United States in 2026 (American Cancer Society), while one in five histology lab positions is vacant, up from 5.6% in the 2016-17 survey to 20.5% in 2024 (ASCP Vacancy Surveys). Backlogs grow and patients wait longer.",
  },
  {
    q: "Where is Kaskaraa Instruments based?",
    a: "Montreal, Quebec, Canada. The company was incorporated in 2025, is part of the District 3 Accelerator Program and collaborates with Concordia University.",
  },
  {
    q: "Who founded Kaskaraa Instruments?",
    a: "Nathan Aruna (research and development), Domenico Valentino (software and electrical), Raphael Ethier (hardware) and Majed Munazzit (business and clinical development). Majed spent ten years in pathology laboratory operations.",
  },
  {
    q: "Is the instrument available to buy?",
    a: "Not yet. The first one is being built now. If your lab wants to talk early, write to us.",
  },
  {
    q: "What does the name Kaskaraa mean?",
    a: "It comes from the kaskara, a straight-bladed sword from Sudan and the central Sahel. We chose it because the work depends on precision.",
  },
  {
    q: "How do I contact Kaskaraa Instruments?",
    a: `Email ${CONTACT_EMAIL}. We reply within a few days.`,
  },
];

// Partners shown in the Affiliations section. Only confirmed ones are shown;
// add the McGill University Health Centre here once it is official.
export const affiliations: { name: string; role: string; url?: string; confirmed: boolean }[] = [
  { name: "District 3", role: "Accelerator Program", url: "https://www.district3.co", confirmed: true },
  { name: "Concordia University", role: "Collaborating university", url: "https://www.concordia.ca", confirmed: true },
  { name: "McGill University Health Centre", role: "Research partner", confirmed: false },
];

// News for the ticker above the footer, newest first. The only part of the site that
// changes often: edit this list and redeploy.
export const news: { date: string; text: string }[] = [
  { date: "2026", text: "Kaskaraa Instruments joins the District 3 Accelerator Program" },
  { date: "2026", text: "Collaborating with Concordia University" },
  { date: "2025", text: "Kaskaraa Instruments incorporated in Montreal" },
];
