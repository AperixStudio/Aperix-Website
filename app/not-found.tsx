import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      data-not-found=""
      className="relative z-10 mx-auto flex min-h-dvh w-full max-w-4xl flex-col items-center px-6 pt-72 pb-36 text-center"
    >
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#7dd3fc]">404</p>
      <h1 className="mt-4 max-w-[18ch] font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        That page isn’t part of the site.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#e8eef6]">
        The link may be outdated, or the page may have moved while the site was being updated.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#38bdf8] px-5 py-3 text-sm font-semibold text-[#0c1017] transition-colors hover:bg-[#7dd3fc]"
        >
          Back home
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
        >
          Contact Aperix
        </Link>
      </div>
    </main>
  );
}
