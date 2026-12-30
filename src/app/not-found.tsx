import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-40">
      <h1 className="text-5xl leading-none text-heading sm:text-7xl">
        This door leads nowhere
      </h1>
      <p className="mt-6 text-lg">We could not find the page you asked for.</p>
      <Link
        href="/#projects"
        className="mt-8 inline-block rounded-full bg-ruby px-6 py-3.5 font-medium text-white hover:bg-burgundy"
      >
        See our projects
      </Link>
    </section>
  );
}
