export default function Loading() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-emerald-50 px-6 py-16">
      <section className="w-full max-w-2xl overflow-hidden rounded-lg border border-emerald-100 bg-white p-8 text-center shadow-xl shadow-emerald-100/70">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-emerald-700">
          Loading
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-950 sm:text-4xl">
          Preparing fresh products
        </h1>
        <p className="mt-4 text-base leading-7 text-gray-600">
          Please wait while QuickCart gets everything ready for you.
        </p>

        <div className="mt-8 space-y-3">
          <div className="h-4 animate-pulse rounded-full bg-emerald-100" />
          <div className="mx-auto h-4 w-5/6 animate-pulse rounded-full bg-emerald-100" />
          <div className="mx-auto h-4 w-2/3 animate-pulse rounded-full bg-emerald-100" />
        </div>
      </section>
    </main>
  );
}
