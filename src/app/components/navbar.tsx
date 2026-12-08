import Link from "next/link";

const links = [
  { href: "/#journey", label: "Journey" },
  { href: "/#problem", label: "Problem" },
  { href: "/#approach", label: "Approach" },
  { href: "/#team", label: "Team" },
];

// One row everywhere. Phones: the wordmark and Contact only (the four anchors repeat the page order),
// not sticky. md and up: every link, one sticky, opaque row. No link is marked as current: they are
// anchors on one page, so a permanent mark would read as an always-active state.
export default function Navbar() {
  return (
    <header className="z-50 border-b border-rule bg-paper md:sticky md:top-0">
      <div className="wrap flex h-14 items-center justify-between md:h-16">
        <Link href="/" className="flex min-h-11 items-center text-body text-ink">
          <span>
            <strong>Kaskaraa</strong> Instruments
          </span>
        </Link>
        <nav aria-label="Main" className="-mr-1.5 flex items-center md:mr-0 md:gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden min-h-11 items-center px-2.5 py-3 text-[length:var(--text-label)] text-ink-2 transition-colors duration-[var(--dur-hover)] ease-out hover:text-ink md:inline-flex"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center px-1.5 text-[length:var(--text-label)] text-ink md:ml-2 md:px-2.5 md:py-3"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
