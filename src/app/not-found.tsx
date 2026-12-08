import Link from "next/link";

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
