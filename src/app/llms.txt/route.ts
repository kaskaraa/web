import { COMPANY, CONTACT_EMAIL, DESCRIPTION, LINKEDIN_URL, SITE_URL, SUMMARY, faq, news, team } from "../site";

// A plain-text summary for AI assistants (llmstxt.org). Built from the same facts as the pages.
export const dynamic = "force-static";

export function GET() {
  const body = `# ${COMPANY}

> ${DESCRIPTION}

${SUMMARY}

## Facts

- Legal name: Kaskaraa Instruments Inc.
- Headquarters: Montreal, Quebec, Canada
- Founded: 2025
- Field: laboratory instruments and automation for histology and anatomical pathology
- Stage: first instrument in development, not yet for sale
- Affiliations: District 3 Accelerator Program; collaboration with Concordia University; ThinkSci Outreach
- Contact: ${CONTACT_EMAIL}
- LinkedIn: ${LINKEDIN_URL}

## Team

${team.map((m) => `- ${m.name}: ${m.jobTitle}. ${m.bio}`).join("\n")}

## News

${news.map((n) => `- ${n.date}: ${n.text}`).join("\n")}

## Questions and answers

${faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages

- [Home](${SITE_URL}/): the problem, what we are building, the team, affiliations and contact
- [About](${SITE_URL}/about): short answers to common questions
- [Contact](${SITE_URL}/contact): how to reach us
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
