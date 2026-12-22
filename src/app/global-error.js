"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#1c333c] px-4 text-[#f4f8fa]">
        <div className="max-w-md rounded-3xl border border-white/25 bg-[#122127]/90 p-8 text-center backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a8c5ce]">
            Ravi Enterprises • New Kaanch Ghar
          </p>
          <h2 className="mt-2 font-serif text-2xl">Page Reload Required</h2>
          <p className="mt-2 text-xs text-[#e6eff2]/80">
            {error?.message || "A temporary refresh issue occurred."}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#122127]"
            >
              Reload View
            </button>
            <a
              href="/"
              className="rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-[#f4f8fa]"
            >
              Back to Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
