"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Flame,
  Layers,
  MessageCircle,
  Play,
  Ruler,
  Sparkles,
} from "lucide-react";
import { STORE_INFO } from "@/data/catalog";

const KITCHEN_HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: "Sleek & Hettich Fittings",
    desc: "German-engineered soft-close tandem drawers, lift-up wall shutters, and smart corner units.",
  },
  {
    icon: Layers,
    title: "Marine Ply & Acrylic Finishes",
    desc: "BWP waterproof plywood carcasses paired with Virgo, Fine Touch & acrylic gloss shutters.",
  },
  {
    icon: Flame,
    title: "Elica & Kutchina Chimneys",
    desc: "Auto-clean suction chimneys, toughened glass hobs, and heavy-gauge SS 304 kitchen basins.",
  },
  {
    icon: Ruler,
    title: "Tailored Layout & Dispatch",
    desc: "Custom site guidance, reliable rates, and on-time delivery across Burhar, Shahdol & Anuppur.",
  },
];

const VIDEO_SRC = "/modular%20kkitchen%20overview%20video.mp4";
const VIDEO_POSTER = "/kltchen%20modular.jpeg";

export default function ModularKitchenOverviewSection() {
  const videoRef = useRef(null);

  const enforceSilentVideo = (videoEl) => {
    if (!videoEl) return;
    if (!videoEl.defaultMuted) videoEl.defaultMuted = true;
    if (!videoEl.muted) videoEl.muted = true;
    if (videoEl.volume !== 0) videoEl.volume = 0;
  };

  useEffect(() => {
    enforceSilentVideo(videoRef.current);
  }, []);

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
    "Namaste Ravi Enterprises, I watched the Modular Kitchen Overview video and would like to discuss a modular kitchen design."
  )}`;

  return (
    <section
      id="modular-kitchen-overview"
      className="glass-mist-band section-band royal-section-py relative overflow-hidden border-b border-ocean-900/10 text-ocean-950"
    >
      <div className="glass-dot-matrix-dark pointer-events-none absolute inset-0 opacity-25" />

      <div className="royal-container relative">
        <div className="grid grid-cols-1 items-center gap-[4.5vh] lg:grid-cols-12 lg:gap-[4vw]">
          {/* Left: Vertical Showroom Video Showcase */}
          <div className="min-w-0 lg:col-span-5">
            <div className="glass-surface-dark mx-auto w-full max-w-[320px] overflow-hidden rounded-3xl p-2.5 shadow-glass sm:max-w-[360px] md:max-w-[380px] lg:max-w-[360px] sm:p-3">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-ocean-950">
                <video
                  ref={videoRef}
                  poster={VIDEO_POSTER}
                  controls
                  muted
                  playsInline
                  webkit-playsinline="true"
                  preload="metadata"
                  onLoadedMetadata={(e) => enforceSilentVideo(e.currentTarget)}
                  onPlay={(e) => enforceSilentVideo(e.currentTarget)}
                  onVolumeChange={(e) => enforceSilentVideo(e.currentTarget)}
                  aria-label="Modular Kitchen Overview Video at Ravi Enterprises"
                  className="block h-full w-full object-cover"
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                  Your browser does not support playing this modular kitchen
                  overview video.
                </video>

                <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ocean-950/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ice-50">
                  <Play className="h-3 w-3 fill-current text-glacier-200" />
                  <span>Kitchen Walkthrough</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 text-ice-100">
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-white">
                    Modular Kitchen Overview
                  </p>
                  <p className="text-[11px] text-glacier-200">
                    Sleek by Asian Paints &amp; Hettich Hardware
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ice-50">
                  0:29 Tour
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Description & Kitchen Highlights */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean-700">
              Modular Kitchen Overview • New Kaanch Ghar
            </p>
            <h2 className="fluid-section-title mt-2 font-serif font-medium text-ocean-950">
              Modern Modular Kitchens,{" "}
              <span className="block italic text-ocean-700">
                Designed for Effortless Living
              </span>
            </h2>

            <p className="fluid-subtitle mt-4 leading-relaxed text-ink-muted">
              Step inside a practical, space-smart modular kitchen crafted with{" "}
              <strong className="font-semibold text-ocean-950">
                Sleek by Asian Paints
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-ocean-950">
                Hettich German hardware
              </strong>
              . As seen in this overview, clean handle-less lines, smooth
              soft-close drawers, tall pantry storage, and warm under-cabinet
              lighting come together to make everyday cooking faster, clutter-free,
              and built to last.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              At Ravi Enterprises, Burhar, we bring together every layer of your
              kitchen under one roof — moisture-resistant BWP marine plywood,
              scratch-proof acrylic and laminate shutters, toughened glass
              accents, SS 304 workstation sinks, and{" "}
              <strong className="font-semibold text-ocean-950">
                Elica &amp; Kutchina auto-clean chimneys
              </strong>
              .
            </p>

            {/* 4 Frosted Highlight Cards */}
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {KITCHEN_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-surface-light rounded-2xl p-4 transition duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ocean-900/15 bg-white/85 text-ocean-900">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold leading-snug text-ocean-950">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Key Assurances */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ocean-900">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-ocean-700" />
                <span>100% Genuine Branded Hardware</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-ocean-700" />
                <span>Custom L-Shape, U-Shape &amp; Parallel Layouts</span>
              </span>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/shop?category=modular-kitchen"
                className="inline-flex items-center gap-2 rounded-full bg-ocean-950 py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-glass-light transition hover:bg-ocean-800"
              >
                <span>Explore Modular Kitchens</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ocean-950">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ocean-900/20 bg-white/75 px-5 py-2.5 text-xs font-semibold text-ocean-950 transition hover:bg-ocean-900 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Kitchen Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
