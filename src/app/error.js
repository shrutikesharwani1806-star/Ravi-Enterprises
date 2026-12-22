"use client";

import Link from "next/link";

export default function AppError({ error, reset }) {
  return (
    <div className="glass-mist-band flex min-h-[70vh] items-center justify-center px-4 text-ocean-950">
      <div className="glass-surface-light max-w-md rounded-3xl p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ocean-700">
          Ravi Enterprises • New Kaanch Ghar
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ocean-950">
          Something refreshed while loading
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
          {error?.message ||
            "Please reload the page to continue viewing our showroom catalog."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-ocean-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-ocean-800"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-full border border-ocean-900/25 px-5 py-2.5 text-xs font-semibold text-ocean-950 hover:bg-white/70"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
