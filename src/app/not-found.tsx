import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section wrap pt-24 lg:pt-40">
      <h1 className="text-display-sm lg:text-display">Nothing at this address.</h1>
      <p className="mt-8">
        <Link href="/" className="link">
          Back to the front page
        </Link>
      </p>
    </section>
  );
}
