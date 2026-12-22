"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import { resolveOptimizedImageSrc } from "@/lib/imageUrl";

export function ExpandableGallery({ images = [], items, className = "" }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const normalizedItems =
    items && items.length > 0
      ? items
      : images.map((src, idx) => ({
          id: `img-${idx}`,
          src,
          title: `Gallery image ${idx + 1}`,
        }));

  const openImage = (index) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);
  };

  const goToNext = (e) => {
    e.stopPropagation();
    if (selectedIndex !== null && normalizedItems.length > 0) {
      setSelectedIndex((selectedIndex + 1) % normalizedItems.length);
    }
  };

  const goToPrev = (e) => {
    e.stopPropagation();
    if (selectedIndex !== null && normalizedItems.length > 0) {
      setSelectedIndex(
        (selectedIndex - 1 + normalizedItems.length) % normalizedItems.length
      );
    }
  };

  const getFlexValue = (index) => {
    if (hoveredIndex === null) {
      return 1;
    }
    return hoveredIndex === index ? 2.4 : 0.65;
  };

  const activeItem =
    selectedIndex !== null ? normalizedItems[selectedIndex] : null;

  return (
    <div className={className}>
      {/* Desktop & Tablet Horizontal Expandable Gallery */}
      <div className="hidden h-[26rem] w-full gap-2.5 md:flex lg:h-[29rem]">
        {normalizedItems.map((item, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <motion.div
              key={item.id || index}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/25 bg-ocean-950/70 shadow-glass"
              style={{ flex: 1, minWidth: 0 }}
              animate={{ flex: getFlexValue(index) }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => openImage(index)}
            >
              <img
                src={resolveOptimizedImageSrc(item.src, 900)}
                alt={item.title || `Gallery image ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              <motion.div
                className="pointer-events-none absolute inset-0 bg-ocean-950"
                initial={{ opacity: 0.28 }}
                animate={{ opacity: isHovered ? 0.05 : 0.34 }}
                transition={{ duration: 0.3 }}
              />

              {/* Top Controls (Category badge + Expand icon) */}
              <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                {item.badge ? (
                  <span
                    className={`truncate rounded-full border border-white/30 bg-ocean-950/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ice-50 backdrop-blur-md transition-opacity duration-300 ${
                      hoveredIndex === null || isHovered
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : (
                  <span />
                )}

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-ocean-950/65 text-ice-50 backdrop-blur-md transition ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Frosted Bottom Caption */}
              {(item.title || item.subtitle || item.href) && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-950/95 via-ocean-950/75 to-transparent p-3.5 pt-10 backdrop-blur-[2px]">
                  {item.title && (
                    <h3 className="line-clamp-2 font-serif text-base font-semibold leading-snug text-white lg:text-lg">
                      {item.title}
                    </h3>
                  )}
                  {item.subtitle && (
                    <p
                      className={`mt-0.5 line-clamp-1 text-[11px] text-glacier-200 transition-opacity duration-300 ${
                        isHovered ? "opacity-100" : "opacity-80"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  )}
                  {item.href && (
                    <div
                      className={`mt-2 transition-all duration-300 ${
                        isHovered
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1 opacity-85"
                      }`}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ocean-950"
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Mobile & Small Screen Responsive Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
        {normalizedItems.map((item, index) => (
          <motion.div
            key={item.id || index}
            whileTap={{ scale: 0.98 }}
            onClick={() => openImage(index)}
            className="glass-surface-dark group relative cursor-pointer overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={resolveOptimizedImageSrc(item.src, 900)}
                alt={item.title || `Gallery image ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              {item.badge && (
                <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-ocean-950/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ice-50 backdrop-blur-md">
                  {item.badge}
                </span>
              )}
            </div>
            {(item.title || item.subtitle || item.href) && (
              <div className="p-4">
                {item.title && (
                  <h3 className="line-clamp-1 font-serif text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                )}
                {item.subtitle && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-glacier-200">
                    {item.subtitle}
                  </p>
                )}
                {item.href && (
                  <Link
                    href={item.href}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white hover:text-ocean-950"
                  >
                    <span>View Product</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Expanded View Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ocean-950/90 p-4 backdrop-blur-lg"
            onClick={closeImage}
          >
            <button
              type="button"
              aria-label="Close gallery"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-ocean-950"
              onClick={closeImage}
            >
              <X className="h-5 w-5" />
            </button>

            {normalizedItems.length > 1 && (
              <button
                type="button"
                aria-label="Previous product"
                className="absolute left-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-ocean-950 sm:left-6"
                onClick={goToPrev}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <motion.div
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={selectedIndex}
                src={resolveOptimizedImageSrc(activeItem.src, 1400)}
                alt={activeItem.title || `Gallery image ${selectedIndex + 1}`}
                className="max-h-[72vh] w-full rounded-2xl border border-white/25 bg-ocean-950/80 object-contain shadow-glass"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.28 }}
              />

              <div className="mt-4 flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/25 bg-ocean-900/80 px-5 py-3 text-white backdrop-blur-xl">
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-medium text-white">
                    {activeItem.title || `Showroom Item ${selectedIndex + 1}`}
                  </p>
                  {activeItem.subtitle && (
                    <p className="truncate text-xs text-glacier-200">
                      {activeItem.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-glacier-100">
                    {selectedIndex + 1} / {normalizedItems.length}
                  </span>
                  {activeItem.href && (
                    <Link
                      href={activeItem.href}
                      onClick={closeImage}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-ocean-950 transition hover:bg-ice-100"
                    >
                      <span>Open Product</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>

            {normalizedItems.length > 1 && (
              <button
                type="button"
                aria-label="Next product"
                className="absolute right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-ocean-950 sm:right-6"
                onClick={goToNext}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Component() {
  const images = [
    "/generated/plywood.jpg",
    "/generated/laminates.jpg",
    "/generated/louvers-panels.jpg",
    "/handle.jpeg",
    "/kitchen view.jpeg",
    "/generated/glass-work.jpg",
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-ocean-950 p-8">
      <ExpandableGallery images={images} className="w-full max-w-7xl" />
    </div>
  );
}

export default ExpandableGallery;
