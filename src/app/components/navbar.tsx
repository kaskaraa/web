import Link from "next/link";

export default function Navbar() {
  return (
    <header className="wrap sticky top-3 z-50 pt-2">
      <div className="flex items-center justify-between rounded-full border border-ink/70 bg-paper/80 backdrop-blur-md pl-6 pr-3 py-2.5 sm:pl-8 sm:pr-4">
        <Link href="/" className="text-base py-1.5">
          <strong>Kaskaraa</strong> Instruments
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-[0.9375rem]">
          <Link href="/#journey" className="hidden md:inline px-3 py-2 hover:text-accent">Journey</Link>
          <Link href="/#problem" className="hidden md:inline px-3 py-2 hover:text-accent">Problem</Link>
          <Link href="/#approach" className="hidden md:inline px-3 py-2 hover:text-accent">Approach</Link>
          <Link href="/#team" className="hidden sm:inline px-3 py-2 hover:text-accent">Team</Link>
          <Link href="/#contact" className="pill ml-2 !min-h-9 pointer-coarse:!min-h-11 !px-4 hover:bg-ink hover:text-paper">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
