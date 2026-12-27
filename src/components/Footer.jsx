"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { CATEGORIES, STORE_INFO, TOP_FIVE_SELLING } from "@/data/catalog";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
    } catch {
      // ignore if offline
    }
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="glass-ocean-band section-shell min-h-[42svh] relative border-t border-white/15 text-ice-100">
      <div className="glass-dot-matrix pointer-events-none absolute inset-0 opacity-20" />
      <div className="royal-container relative py-[5.5vh] lg:py-[7.5vh]">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-[2.2vw]">
          {/* Brand & Showroom Contact Details */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={STORE_INFO.logo}
                alt="Ravi Enterprises Crest Logo"
                loading="eager"
                decoding="async"
                className="h-12 w-12 shrink-0 rounded-full object-contain shadow-glass"
              />
              <div className="leading-none">
                <span className="block font-serif text-xl font-semibold tracking-[0.1em] text-ice-50">
                  RAVI ENTERPRISES
                </span>
                <span className="block text-[9px] uppercase tracking-[0.26em] text-glacier-200">
                  New Kaanch Ghar • Since 1990
                </span>
              </div>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-ice-200/80">
              Best quality &amp; work across Burhar, Shahdol, Anuppur, Dhanpuri,
              Amlai &amp; nearby areas since 1990 — architectural glass, branded
              plywood, laminates, modular kitchens, louvers, railings &amp; interiors.
            </p>
            <div className="mt-4 space-y-2.5 text-xs text-ice-100/85">
              <p className="flex items-center gap-2">
                <User className="h-3.5 w-3.5 shrink-0 text-glacier-200" />
                <span>Proprietors: {STORE_INFO.owner.name}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-glacier-200" />
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {STORE_INFO.address}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-glacier-200" />
                <a
                  href={`tel:+91${STORE_INFO.phone}`}
                  className="hover:text-white"
                >
                  Phone: {STORE_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-glacier-200" />
                <a
                  href={`https://wa.me/${STORE_INFO.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {STORE_INFO.whatsappShort}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-glacier-200" />
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  className="truncate hover:text-white"
                >
                  {STORE_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-glacier-200" />
                <span>{STORE_INFO.hoursFull}</span>
              </p>
            </div>
          </div>

          {/* Product Categories Column */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-white">
              Product Range
            </h4>
            <ul className="mt-4 space-y-2 text-xs text-ice-200/80">
              {CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/shop?category=${cat.id}`}
                    className="transition hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top 5 Selling Column */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-white">
              Top 5 Selling
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-ice-200/80">
              {TOP_FIVE_SELLING.map((item) => (
                <li key={item.rank}>
                  <Link
                    href={`/shop?category=${item.category}`}
                    className="transition hover:text-white"
                  >
                    {item.rank}. {item.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/#best-services"
                  className="text-glacier-200 transition hover:text-white"
                >
                  On-Time Material Dispatch →
                </Link>
              </li>
            </ul>
          </div>

          {/* About & Studio Column */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-white">
              Showroom
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-ice-200/80">
              <li>
                <Link href="/our-story" className="transition hover:text-white">
                  35+ Years Legacy (Since 1990)
                </Link>
              </li>
              <li>
                <Link href="/collections" className="transition hover:text-white">
                  Architectural Collections
                </Link>
              </li>
              <li>
                <Link href="/styling-guide" className="transition hover:text-white">
                  Home Interior &amp; Kitchen Guide
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Directions to Hardi Road, Ward No-3
                </Link>
              </li>
              <li>
                <Link href="/sign-in" className="transition hover:text-white">
                  Sign In / Register
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="transition hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Updates & Price List Inquiry Column */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <h4 className="font-serif text-lg font-semibold tracking-wide text-white">
              Catalog &amp; Rate Updates
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-ice-200/80">
              Leave your email to receive new laminate catalogs, modular kitchen
              designs, and seasonal updates from Ravi Enterprises.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                suppressHydrationWarning
                className="w-full rounded-l-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-ice-50 placeholder:text-ice-200/50 focus:border-white/60 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                suppressHydrationWarning
                className="flex items-center justify-center rounded-r-xl bg-white px-3 text-ocean-950 transition hover:bg-ice-100"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-[11px] text-glacier-200">
                Thank you! We will share fresh catalog updates soon.
              </p>
            )}
          </div>
        </div>

        <div className="mt-[5vh] flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-[11px] text-ice-200/70 sm:flex-row sm:text-left">
          <p>
            © {year} {STORE_INFO.name} ({STORE_INFO.showroomAlias}) • Since{" "}
            {STORE_INFO.openedDate} • {STORE_INFO.email}
          </p>
          <p>
            {STORE_INFO.hoursFull} • Phone: {STORE_INFO.phone} • WhatsApp:{" "}
            {STORE_INFO.whatsappShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
