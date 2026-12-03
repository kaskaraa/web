import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-28">
      <h1 className="display text-5xl sm:text-7xl">Nothing at this address.</h1>
      <p className="mt-8 text-xl">
        <Link href="/" className="underline decoration-rule decoration-2 hover:text-accent hover:decoration-accent">
          Back to the front page
        </Link>
      </p>
    </section>
  );
}
