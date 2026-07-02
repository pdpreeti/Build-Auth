import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-emerald-50 px-6 py-16">
      <section className="max-w-xl text-center">
        <p className="text-lg font-semibold text-emerald-700">404</p>
        <h1 className="mt-3 text-4xl font-bold text-gray-950 sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-5 text-lg leading-8 text-gray-700">
          Sorry, the page you are looking for does not exist or may have been
          moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
