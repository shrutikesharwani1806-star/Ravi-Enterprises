"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { ExpandableGallery } from "@/components/ui/gallery-animation";
import { CATEGORIES, TOP_FIVE_SELLING } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const FEATURED_CATEGORY_ORDER = [
  "plywood",
  "laminates",
  "louvers-panels",
  "handles-locks",
  "modular-kitchen",
  "glass-work",
];

export default function TopSellersSection() {
  const { dresses } = useStore();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredList =
    activeCategory === "all"
      ? (() => {
          const picked = FEATURED_CATEGORY_ORDER.map(
            (catId) =>
              dresses.find((p) => p.category === catId && p.bestseller) ||
              dresses.find((p) => p.category === catId)
          ).filter(Boolean);
          const pickedIds = new Set(picked.map((p) => p.id));
          for (const d of dresses) {
            if (picked.length >= 6) break;
            if (!pickedIds.has(d.id)) {
              picked.push(d);
              pickedIds.add(d.id);
            }
          }
          return picked;
        })()
      : dresses.filter((product) => product.category === activeCategory);

  const topProducts = filteredList.slice(0, 6);
  const extraCount =
    activeCategory === "all"
      ? Math.max(0, dresses.length - topProducts.length)
      : Math.max(0, filteredList.length - topProducts.length);

  const galleryItems = topProducts.map((product) => ({
    id: product.id,
    src: product.image || "/shop interior.jpeg",
    title: product.name,
    subtitle: `${product.fabric} • ${product.occasion}`,
    badge: product.categoryLabel,
    href: `/product/${product.slug}`,
  }));

  return (
    <section className="glass-ocean-band section-band royal-section-py relative text-ice-50">
      <div className="glass-dot-matrix pointer-events-none absolute inset-0 opacity-20" />

      <div className="royal-container relative">
        {/* Top 5 Selling Frosted Glass Numbered Cards */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.26em] text-glacier-200">
              <Flame className="h-3.5 w-3.5 text-glacier-200" />
              <span>Most Demanded at New Kaanch Ghar</span>
            </p>
            <h2 className="fluid-section-title mt-1.5 font-serif font-normal text-white">
              Top 5 Selling Items
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-glacier-200 transition hover:text-white"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Numbered 01-05 Frosted Glass Row */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {TOP_FIVE_SELLING.map((item, idx) => (
            <Link
              key={item.rank}
              href={`/shop?category=${item.category}`}
              className={`glass-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl p-3.5 transition duration-300 hover:-translate-y-1 hover:border-white/55 sm:p-4 ${
                idx === TOP_FIVE_SELLING.length - 1 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="h-12 w-12 overflow-hidden rounded-xl border border-white/30 bg-ocean-950/60 sm:h-14 sm:w-14">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                  />
                </div>
                <span className="font-serif text-4xl font-semibold leading-none text-white/25 transition group-hover:text-white/45">
                  {item.rank}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-serif text-xl font-medium text-white group-hover:text-glacier-100">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-ice-200/80">
                  {item.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Filterable 6-Card Expandable Gallery Showcase */}
        <div className="mt-12 border-t border-white/15 pt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-glacier-200">
              Hover (desktop) or tap (phone) any card to expand • Tap expand icon for full view (
              {topProducts.length} Highlights)
            </p>
          </div>

          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              suppressHydrationWarning
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                activeCategory === "all"
                  ? "bg-white text-ocean-950 shadow-sm"
                  : "border border-white/25 bg-white/10 text-ice-100 hover:border-white/50"
              }`}
            >
              All Top Highlights
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                suppressHydrationWarning
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                  activeCategory === cat.id
                    ? "bg-white text-ocean-950 shadow-sm"
                    : "border border-white/25 bg-white/10 text-ice-100 hover:border-white/50"
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          {galleryItems.length > 0 ? (
            <>
              <ExpandableGallery items={galleryItems} className="mt-7 w-full" />
              {extraCount > 0 && (
                <div className="mt-7 text-center">
                  <Link
                    href={
                      activeCategory === "all"
                        ? "/shop"
                        : `/shop?category=${activeCategory}`
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ocean-950"
                  >
                    <span>
                      View {extraCount} More in Categories &amp; Catalog
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="glass-surface-dark mt-7 rounded-2xl px-6 py-10 text-center">
              <p className="font-serif text-xl text-white">
                More items coming soon in this category
              </p>
              <p className="mt-1 text-xs text-ice-200/80">
                Contact us on WhatsApp 9424984983 or visit our Burhar showroom.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
