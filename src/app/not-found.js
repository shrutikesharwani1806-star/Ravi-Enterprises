import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="glass-mist-band flex min-h-[70vh] flex-col items-center justify-center px-6 text-center text-ocean-950">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean-700">
        Ravi Enterprises • New Kaanch Ghar
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-ocean-950">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-ink-muted">
        The product or page you are looking for could not be found. Explore our
        showroom catalog below.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ocean-800"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
