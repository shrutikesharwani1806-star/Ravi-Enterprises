"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, UserPlus } from "lucide-react";
import AnimatedDollShowcase from "@/components/auth/AnimatedDollShowcase";
import PasswordInput from "@/components/auth/PasswordInput";
import { STORE_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function RegisterPage() {
  const router = useRouter();
  const { registerUser, logoutUser, isLoggedIn, isAdmin, currentUser } =
    useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [alreadyExists, setAlreadyExists] = useState(false);
  const [successNotice, setSuccessNotice] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAlreadyExists(false);
    setSuccessNotice("");
    setSubmitting(true);
    const res = await registerUser({ name, email, phone, password });
    setSubmitting(false);
    if (!res.ok) {
      setAlreadyExists(Boolean(res.alreadyExists));
      setError(res.error);
      return;
    }
    const targetUrl = res.role === "admin" ? "/owner" : "/";
    setSuccessNotice(
      res.role === "admin"
        ? "Registered as Admin! Opening Owner Studio..."
        : "Account created! Opening Ravi Enterprises..."
    );
    router.push(targetUrl);
    router.refresh();
  };

  return (
    <div className="glass-ocean-band min-h-[84vh] py-[5vh] text-ice-50 sm:py-[7vh]">
      <div className="royal-container">
        <div className="grid grid-cols-1 items-center gap-[4vh] lg:grid-cols-12 lg:gap-[3.5vw]">
          <div className="hidden lg:col-span-6 lg:block">
            <AnimatedDollShowcase />
          </div>

          <div className="lg:col-span-6">
            <div className="glass-surface-dark mx-auto w-full max-w-md rounded-3xl p-6 sm:p-8">
              <div className="text-center">
                <Link
                  href="/"
                  title="Go to Home"
                  className="inline-flex flex-col items-center transition hover:opacity-90"
                >
                  <img
                    src={STORE_INFO.logo}
                    alt="Ravi Enterprises Logo"
                    className="mx-auto h-14 w-14 rounded-full object-contain shadow-glass transition hover:scale-105"
                  />
                  <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-glacier-200">
                    Ravi Enterprises • New Kaanch Ghar
                  </span>
                </Link>
                <h1 className="mt-1 font-serif text-3xl font-medium text-white">
                  Create Account
                </h1>
                <p className="mt-2 text-xs leading-relaxed text-ice-200/80">
                  Register with Ravi Enterprises. Only the primary Admin account
                  accesses the Owner Studio; customer accounts stay in the
                  showroom view.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 rounded-xl border border-white/20 bg-white/10 p-1">
                <Link
                  href="/sign-in"
                  className="rounded-lg py-2 text-center text-xs font-semibold text-ice-100 transition hover:text-white"
                >
                  Sign In
                </Link>
                <span className="rounded-lg bg-white py-2 text-center text-xs font-semibold text-ocean-950">
                  Register
                </span>
              </div>

              {isLoggedIn && (
                <div className="mt-4 flex flex-col gap-2 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs text-ice-50">
                  <p>
                    Signed in as <strong>{currentUser?.name}</strong> (
                    {isAdmin ? "Admin" : "User"}).
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {isAdmin && (
                      <Link
                        href="/owner"
                        className="font-semibold text-glacier-200 underline underline-offset-4 hover:text-white"
                      >
                        Go to Owner Studio
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={logoutUser}
                      className="font-semibold text-red-300 underline underline-offset-4 hover:text-red-200"
                    >
                      Sign Out First
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div
                  className={`mt-4 rounded-xl border px-3.5 py-3 text-xs ${
                    alreadyExists
                      ? "border-amber-400/60 bg-amber-950/60 text-amber-100"
                      : "border-red-400/40 bg-red-950/60 text-red-200"
                  }`}
                >
                  <p className="font-semibold">
                    {alreadyExists
                      ? "Account Already Registered"
                      : "Registration Issue"}
                  </p>
                  <p className="mt-0.5 leading-relaxed opacity-90">{error}</p>
                  {alreadyExists && (
                    <Link
                      href="/sign-in"
                      className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-ocean-950 hover:bg-ice-100"
                    >
                      <span>Sign In Instead</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              )}

              {successNotice && (
                <div className="mt-4 rounded-xl border border-emerald-400/50 bg-emerald-950/60 px-3.5 py-2.5 text-xs font-medium text-emerald-100">
                  {successNotice}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    suppressHydrationWarning
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-ice-200/45 focus:border-white/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    suppressHydrationWarning
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-ice-200/45 focus:border-white/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    suppressHydrationWarning
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-ice-200/45 focus:border-white/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Password
                  </label>
                  <PasswordInput
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  suppressHydrationWarning
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-ocean-950 transition hover:bg-ice-100 disabled:opacity-60"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>
                    {submitting ? "Creating Account..." : "Create Account"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-4 text-center text-xs">
                <p className="text-ice-200/80">
                  Already have an account?{" "}
                  <Link
                    href="/sign-in"
                    className="font-semibold text-glacier-200 underline underline-offset-4 hover:text-white"
                  >
                    Sign In
                  </Link>
                </p>
                <Link href="/" className="text-ice-200/65 hover:text-white">
                  ← Back to Showroom
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
