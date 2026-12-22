"use client";

import Link from "next/link";
import { ArrowUpRight, Award, Layers, MapPin } from "lucide-react";
import ClothCarouselRail from "@/components/home/ClothCarouselRail";
import { STORE_INFO } from "@/data/catalog";

export default function CraftsmanshipSection() {
  const pillars = [
    {
      icon: Award,
      title: "35+ Years Since 1990",
      desc: "Decades of proven expertise in architectural glass cutting, toughened glass, mirrors, and hardware.",
    },
    {
      icon: Layers,
      title: "18+ Product Categories",
      desc: "Glass, Century & Greenply plywood, laminates, louvers, kitchens, handles, locks, railings, doors & chimneys.",
    },
    {
      icon: MapPin,
      title: "Visit New Kaanch Ghar",
      desc: STORE_INFO.address,
    },
  ];

  return (
    <section className="glass-mist-band royal-section-py relative overflow-hidden text-ocean-950">
      <div className="glass-dot-matrix-dark pointer-events-none absolute inset-0 opacity-25" />

      <div className="royal-container relative">
        <div className="grid grid-cols-1 items-center gap-[4.5vh] md:grid-cols-2 lg:grid-cols-12 lg:gap-[3vw]">
          {/* Left 3D Showroom Rail */}
          <div className="lg:col-span-5">
            <ClothCarouselRail />
          </div>

          {/* Center Editorial */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean-700">
              Quality &amp; Variety
            </p>
            <h2 className="fluid-section-title mt-2 font-serif font-medium text-ocean-950">
              Best Product Quality, Chosen for Lasting Homes
            </h2>
            <p className="fluid-subtitle mt-4 leading-relaxed text-ink-muted">
              Every sheet of plywood, laminate folder, toughened glass panel,
              handle, and kitchen fitting at Ravi Enterprises is hand-verified
              for genuine brand authenticity and reliable rates.
            </p>
            <Link
              href="/our-story"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ocean-950 py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-glass-light transition hover:bg-ocean-800"
            >
              <span>Explore Our Showroom</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ocean-950">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          {/* Right 3 Pillars */}
          <div className="glass-surface-light grid grid-cols-1 gap-5 rounded-3xl p-6 md:col-span-2 md:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ocean-900/15 bg-white/80 text-ocean-900">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-ocean-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
