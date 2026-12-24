"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock, Shield } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { useStore } from "@/context/StoreContext";

const WHY_CARDS = [
  {
    step: "01",
    title: "Material Dispatched on Time",
    desc: "Fast, scheduled loading and reliable dispatch for plywood, glass sheets, doors, and complete interior orders.",
    offsetClass: "lg:translate-y-0",
  },
  {
    step: "02",
    title: "Reliable Rates with Best Quality",
    desc: "Fair, transparent retail and wholesale rates across Century, Greenply, Hettich, Sleek, Virgo, and Godrej.",
    offsetClass: "lg:-translate-y-3",
  },
  {
    step: "03",
    title: "Best Product Quality",
    desc: "100% genuine ISI-certified materials backed by 35+ years of trust since 1990 at New Kaanch Ghar.",
    offsetClass: "lg:translate-y-2",
  },
  {
    step: "04",
    title: "Best Quality & Work Across Region",
    desc: "Trusted across Burhar, Shahdol, Anuppur, Dhanpuri, Amlai & nearby areas for precision toughened glass, LED mirrors, railings & interiors.",
    offsetClass: "lg:-translate-y-1",
  },
];

export default function HeritageEditSection() {
  const { siteMedia } = useStore();

  return (
    <section className="glass-mist-band section-band royal-section-py relative text-ocean-950">
      <div className="glass-dot-matrix-dark pointer-events-none absolute inset-0 opacity-30" />

      <div className="royal-container relative">
        {/* Top Row: Reference-style "Why Ravi Enterprises" Intro + 4 Frosted Folder-Tab Glass Cards */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean-700">
              Why Ravi Enterprises
            </p>
            <h2 className="fluid-section-title mt-2 font-serif font-medium italic text-ocean-950">
              35+ Years of Glass &amp; Interior Excellence
            </h2>
          </div>
          <div className="lg:col-span-7 lg:text-right">
            <p className="fluid-subtitle max-w-xl leading-relaxed text-ink-muted lg:ml-auto">
              Since 1990, homeowners, builders, and carpenters across Burhar,
              Shahdol, Anuppur, and nearby areas trust New Kaanch Ghar for best
              quality, punctual dispatch, and dependable rates.
            </p>
          </div>
        </div>

        {/* 4 Stepped Frosted Glass Cards (Matching reference Section 2) */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {WHY_CARDS.map((card) => (
            <div
              key={card.step}
              className={`glass-surface-light relative rounded-2xl p-5 transition duration-300 hover:-translate-y-1 ${card.offsetClass}`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ocean-900/10 text-ocean-900">
                  {card.step === "01" ? (
                    <Clock className="h-4 w-4" />
                  ) : card.step === "02" ? (
                    <BadgeCheck className="h-4 w-4" />
                  ) : (
                    <Shield className="h-4 w-4" />
                  )}
                </span>
                <span className="font-serif text-2xl font-semibold text-ocean-900/20">
                  {card.step}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-ocean-950">
                {card.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Row: Signature Glass & Interior Showcase */}
        <div className="mt-14 grid grid-cols-1 items-center gap-[5vh] lg:grid-cols-12 lg:gap-[3.5vw]">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ocean-700">
              Showroom Signature Edits
            </p>
            <h3 className="fluid-section-title mt-2 font-serif font-medium text-ocean-950">
              Crafted Through Glass, Wood &amp; Steel
            </h3>
            <p className="fluid-subtitle mt-4 leading-relaxed text-ink-muted">
              From custom architectural glass work and modular kitchens to
              century-grade plywood and fluted louvers — every material is on
              live display at our Hardi Road showroom.
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ocean-950 py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-glass-light transition hover:bg-ocean-800"
            >
              <span>Explore Collections</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ocean-950">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-[3.5vh] sm:grid-cols-3 sm:gap-[2vw] lg:col-span-8">
            {siteMedia.heritageEdit.map((item) => (
              <Link
                key={item.id}
                href={`/shop?category=${item.category}`}
                className="group block"
              >
                <div className="glass-surface-light overflow-hidden rounded-3xl p-1.5 transition duration-300 group-hover:-translate-y-1.5">
                  <EditorialImage
                    src={item.image}
                    slotId={item.id}
                    alt={item.title}
                    slotLabel={item.imageSlot}
                    motif={item.motif}
                    variant="dark"
                    imgPosition="object-center"
                    priority
                    cardData={{
                      kind: "slotText",
                      id: item.id,
                      title: item.title,
                      subtitle: item.subtitle,
                    }}
                    className="aspect-[4/5] w-full rounded-2xl sm:aspect-[3/4]"
                  />
                </div>
                <div className="mt-3 text-center">
                  <h4 className="font-serif text-xl font-semibold text-ocean-950 group-hover:text-ocean-700">
                    {item.title}
                  </h4>
                  <p className="text-xs text-ink-muted">{item.subtitle}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-ocean-800">
                    <span>Explore</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
