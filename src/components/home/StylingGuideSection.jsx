"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { useStore } from "@/context/StoreContext";

export default function StylingGuideSection() {
  const { siteMedia } = useStore();

  return (
    <section className="glass-ocean-band section-band royal-section-py relative text-ice-50">
      <div className="glass-dot-matrix pointer-events-none absolute inset-0 opacity-20" />
      <div className="royal-container relative grid grid-cols-1 items-center gap-[5vh] lg:grid-cols-12 lg:gap-[3.5vw]">
        {/* Left Copy */}
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-glacier-200">
            Interior &amp; Kitchen Planning
          </p>
          <h2 className="fluid-section-title mt-2 font-serif font-normal text-white">
            Every Room,{" "}
            <span className="block italic text-glacier-200">
              Thoughtfully Engineered
            </span>
          </h2>
          <p className="fluid-subtitle mt-4 leading-relaxed text-ice-100/85">
            Pair Sleek &amp; Hettich modular kitchens with Elica &amp; Kutchina
            chimneys, match Century plywood with Virgo &amp; Fine Touch
            laminates, and finish with Charcoal Louvers and toughened glass.
          </p>
          <Link
            href="/styling-guide"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-ocean-950 shadow-glass transition hover:bg-ice-100"
          >
            <span>Explore Interior Guide</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ocean-900 text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Right 3 Frosted Glass Lookbook Cards */}
        <div className="grid grid-cols-1 gap-5 px-2 sm:grid-cols-3 sm:gap-[2vw] sm:px-0 lg:col-span-8">
          {siteMedia.stylingLooks.map((look) => (
            <Link
              key={look.id}
              href={`/shop?category=${look.category}`}
              className={`glass-surface-light group block transform rounded-2xl p-2.5 pb-4 text-ocean-950 transition duration-300 hover:rotate-0 hover:-translate-y-1.5 ${look.rotation}`}
            >
              <EditorialImage
                src={look.image}
                slotId={look.id}
                alt={look.title}
                slotLabel={look.imageSlot}
                motif={look.motif}
                variant="dark"
                imgPosition="object-center"
                cardData={{
                  kind: "slotText",
                  id: look.id,
                  title: look.title,
                  subtitle: look.subtitle,
                }}
                className="aspect-[4/5] w-full rounded-xl sm:aspect-[3/4]"
              />
              <div className="mt-3 text-center">
                <h3 className="font-serif text-lg font-semibold text-ocean-950">
                  {look.title}
                </h3>
                <p className="text-xs text-ink-muted">{look.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
