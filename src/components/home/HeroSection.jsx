"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { STORE_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { resolveOptimizedImageSrc } from "@/lib/imageUrl";

export default function HeroSection() {
  const { siteMedia, isAdmin, setActiveImageAction, slotTextOverrides } = useStore();

  const rawHeroSrc = siteMedia.hero || "/opt/shop-outside.webp";
  const heroSrc = resolveOptimizedImageSrc(rawHeroSrc, 1200);
  const [heroImgLoaded, setHeroImgLoaded] = useState(true);

  useEffect(() => {
    setHeroImgLoaded(true);
  }, [heroSrc]);

  const heroFocal = slotTextOverrides?.["re-hero-cover"]?.focalPosition || "50% 45%";
  const heroLaptopFocal =
    slotTextOverrides?.["re-hero-cover"]?.laptopFocalPosition || heroFocal;
  const heroLaptopContain = heroLaptopFocal === "contain";

  const heroCopy = slotTextOverrides?.["site-hero-copy"] || {};
  const heroEyebrow = heroCopy.eyebrow || "New Kaanch Ghar • Burhar Since 1990";
  const heroTitle = heroCopy.title || "Ravi Enterprises";
  const heroItalicTitle = heroCopy.italicTitle || "Architectural Glass & Interiors";
  const heroSubtitle =
    heroCopy.subtitle ||
    "Serving Burhar, Shahdol, Anuppur & nearby areas with best quality glass work, Century & Greenply plywood, fine laminates, hardware, and Sleek & Hettich modular kitchens.";
  const heroAddress = heroCopy.address || "Near NDC College, Hardi Road, Ward No-3";
  const heroHours = heroCopy.hours || "10 AM – 8:30 PM (Fri Closed)";
  const heroPhone = heroCopy.phone || STORE_INFO.phoneDisplay;
  const heroPhoneDigits = heroPhone.replace(/\D/g, "").slice(-10) || STORE_INFO.phone;

  const openCoverEditor = () =>
    setActiveImageAction({
      slotId: "re-hero-cover",
      label: "Landing Background Cover (Outside Showroom)",
      src: rawHeroSrc,
      aspect: "16/9",
    });

  return (
    <section className="glass-ocean-band relative overflow-hidden text-ice-50">
      {/* Atmospheric Luminous Glass Waves & Dot Matrix */}
      <div className="glass-dot-matrix pointer-events-none absolute inset-0 opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-glacier-300/20 blur-[110px]"
      />

      {/* Admin Quick Controls */}
      {isAdmin && (
        <div className="absolute right-4 top-4 z-30 flex flex-wrap items-center gap-2">
          <Link
            href="/owner?tab=cards"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-ocean-950/90 px-3.5 py-1.5 text-xs font-semibold text-ice-50 shadow-glass transition hover:bg-white hover:text-ocean-950"
          >
            <span>Edit Site Info</span>
          </Link>
          <button
            type="button"
            onClick={openCoverEditor}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-ocean-950/90 px-3.5 py-1.5 text-xs font-semibold text-ice-50 shadow-glass transition hover:bg-white hover:text-ocean-950"
          >
            <Camera className="h-3.5 w-3.5" />
            <span>Change Showroom Cover</span>
          </button>
        </div>
      )}

      <div className="royal-container relative z-10 py-[5.5vh] lg:py-[7.5vh]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-[4vw]">
          {/* Left Minimal Editorial Hero */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-glacier-100 backdrop-blur-md sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 text-glacier-200" />
              <span>{heroEyebrow}</span>
            </div>

            <h1 className="fluid-hero-title mt-5 font-serif font-normal tracking-tight text-white">
              {heroTitle}
              <span className="mt-1 block italic text-glacier-200">
                {heroItalicTitle}
              </span>
            </h1>

            <p className="fluid-subtitle mt-4 max-w-xl leading-relaxed text-ice-100/85">
              {heroSubtitle}
            </p>

            {/* Primary Clean Pill Actions */}
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/shop"
                className="inline-flex items-center justify-between gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-ocean-950 shadow-glass transition hover:bg-ice-100 sm:justify-center"
              >
                <span>Explore Collection</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ocean-900 text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <a
                href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
                  "Namaste Ravi Enterprises (New Kaanch Ghar), I would like to inquire about glass, plywood, laminates, or modular kitchen products."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-glacier-200" />
                <span>WhatsApp Inquiry</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-glacier-100 transition hover:border-white/45 hover:text-white"
              >
                <span>Visit Showroom</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Minimal Single-Row Showroom Summary */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-5 text-xs text-ice-100/80">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-glacier-200" />
                <span>{heroAddress}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-glacier-200" />
                <span>{heroHours}</span>
              </span>
              <a
                href={`tel:+91${heroPhoneDigits}`}
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-glacier-200" />
                <span>{heroPhone}</span>
              </a>
            </div>
          </div>

          {/* Right Frosted Glass Showroom Frame */}
          <div className="lg:col-span-5">
            <div className="glass-surface relative overflow-hidden rounded-3xl p-2.5">
              <div className="relative overflow-hidden rounded-2xl bg-ocean-950/90">
                <img
                  src={heroSrc}
                  alt="Ravi Enterprises New Kaanch Ghar Showroom Exterior in Burhar"
                  decoding="async"
                  fetchPriority="high"
                  onLoad={() => setHeroImgLoaded(true)}
                  onError={() => setHeroImgLoaded(true)}
                  style={{
                    "--lss-pos-mobile": heroFocal,
                    "--lss-pos-laptop": heroLaptopContain ? "50% 50%" : heroLaptopFocal,
                  }}
                  className={`lss-responsive-img-pos aspect-[4/5] max-h-[520px] w-full transition-opacity duration-300 ${
                    heroImgLoaded ? "opacity-100" : "opacity-0"
                  } ${heroLaptopContain ? "object-contain" : "object-cover"}`}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-950/95 via-ocean-950/60 to-transparent p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-serif text-base font-medium text-white">
                        New Kaanch Ghar, Burhar
                      </p>
                      <p className="text-[11px] text-glacier-200/90">
                        35+ Years of Trust &amp; Craftsmanship
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ice-50 backdrop-blur-md">
                      Est. 1990
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
