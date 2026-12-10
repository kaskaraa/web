import Link from "next/link";
import { CONTACT_EMAIL, LINKEDIN_URL } from "../site";

const quiet = "max-md:inline-flex max-md:min-h-11 max-md:items-center underline-offset-[0.18em] decoration-1 hover:underline";

export default function Footer() {
  return (
    <footer className="bg-paper">
      <div aria-hidden="true" className="hatch h-2" />
      <div className="wrap">
        <div className="grid12 gap-y-8 pt-12 pb-16">
          <p className="col-span-2 lg:col-[1/4]">
            <span className="font-demi">Kaskaraa Instruments</span>
            <br />
            <span className="text-ink-2">Automation for the histology lab</span>
          </p>
          <p className="col-span-2 flex flex-col items-start lg:col-[5/7]">
            <Link href="/#team" className={quiet}>Team</Link>
            <Link href="/about" className={quiet}>About</Link>
          </p>
          <p className="col-span-2 flex flex-col items-start lg:col-[7/9]">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={quiet}>LinkedIn</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className={quiet}>Email</a>
          </p>
          <p className="col-span-2 lg:col-[10/13]">
            Montreal, Quebec
            <br />
            &copy; {new Date().getFullYear()} Kaskaraa Instruments Inc.
          </p>
          <p className="col-span-4 text-small text-ink-2 lg:col-[1/13] lg:mt-4">
            Member of the District 3 Accelerator Program. Collaborating with Concordia University. Partner:{" "}
            <a href="https://linktr.ee/thinkscioutreach" target="_blank" rel="noopener noreferrer" className="link">
              ThinkSci Outreach
            </a>
            .
          </p>
        </div>
        <div className="pt-16 pb-12">
          <picture>
            <source media="(min-width: 640px)" srcSet="/art/wordmark-1280.svg" />
            <img src="/art/wordmark-390.svg" alt="" aria-hidden="true" className="block h-auto w-full" />
          </picture>
        </div>
      </div>
    </footer>
  );
}
