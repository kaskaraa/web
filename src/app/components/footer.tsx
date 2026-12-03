import Link from "next/link";
import { CONTACT_EMAIL, LINKEDIN_URL } from "../site";

export default function Footer() {
  return (
    <footer className="on-deep bg-deep text-tint-2 overflow-hidden">
      <div className="wrap">
        <div className="border-t border-tint-2/30 pt-10 pb-14 grid gap-8 grid-cols-2 md:grid-cols-4 text-lg leading-snug">
          <p className="text-tint">
            Kaskaraa Instruments
            <br />
            <span className="text-tint-2">Automation for the histology lab</span>
          </p>
          <p className="flex flex-col gap-1.5">
            <Link href="/team" className="hover:text-paper">Team</Link>
            <Link href="/about" className="hover:text-paper">About</Link>
          </p>
          <p className="flex flex-col gap-1.5">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-paper">LinkedIn</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-paper">Email</a>
          </p>
          <p>
            Montreal, Quebec
            <br />
            &copy; {new Date().getFullYear()} Kaskaraa Instruments Inc.
          </p>
          <p className="col-span-2 md:col-span-4 text-base">
            Member of the{" "}
            <a href="https://www.district3.co" target="_blank" rel="noopener noreferrer" className="underline decoration-tint-2/40 hover:text-paper">
              District 3 Innovation Centre
            </a>
            , Concordia University. Partner:{" "}
            <a href="https://linktr.ee/thinkscioutreach" target="_blank" rel="noopener noreferrer" className="underline decoration-tint-2/40 hover:text-paper">
              ThinkSci Outreach
            </a>
            .
          </p>
        </div>
      </div>
      <p aria-hidden="true" className="select-none text-center font-semibold lowercase leading-[0.72] tracking-[-0.04em] text-accent text-[23vw] -mb-[2vw]">
        kaskaraa
      </p>
    </footer>
  );
}
