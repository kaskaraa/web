import { CONTACT_EMAIL } from "../site";

// The one call to action: the address set as display type. Home, /about and /contact.
export default function EmailLink() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="inline-block min-h-11 font-demi text-h2-sm leading-[1.1] underline decoration-ink-2 decoration-2 underline-offset-[0.12em] transition-[text-decoration-color] duration-[var(--dur-hover)] ease-out [overflow-wrap:anywhere] hover:decoration-ink md:text-h2 lg:text-display"
    >
      {CONTACT_EMAIL}
    </a>
  );
}
