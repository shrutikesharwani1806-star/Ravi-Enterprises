"use client";

import { useEffect, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const SHOWROOM_STAGES = [
  {
    id: "glass",
    category: "glass-work",
    label: "Glass Work",
    title: "Best Glass Work in Burhar",
    subtitle: "Toughened, Fluted, Etched & LED Mirror Glass Since 1990",
    fallbackImage: "/generated/glass-work.jpg",
  },
  {
    id: "kitchen",
    category: "modular-kitchen",
    label: "Modular Kitchen",
    title: "Sleek & Hettich Modular Kitchens",
    subtitle: "Asian Paints Sleek, Hettich Hardware & Elica / Kutchina Chimneys",
    fallbackImage: "/modular kithen image.jpeg",
  },
  {
    id: "plywood",
    category: "plywood",
    label: "Plywood & Laminates",
    title: "Century Plywood & Designer Laminates",
    subtitle: "Greenply, Black Cobra, JMJ, Red Teak, Pearl • Virgo & Advance",
    fallbackImage: "/generated/plywood.jpg",
  },
  {
    id: "handles",
    category: "handles-locks",
    label: "Handles & Locks",
    title: "Designer Handles & Mortise Locks",
    subtitle: "Cabinet & Door Handles • Pearl, Godrej & Dorset Security Sets",
    fallbackImage: "/handle.jpeg",
  },
];

export default function AnimatedDollShowcase() {
  const { dresses, categoriesList } = useStore();
  const [stageIdx, setStageIdx] = useState(0);
  const [previewLoaded, setPreviewLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % SHOWROOM_STAGES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const current = SHOWROOM_STAGES[stageIdx];
  const livePhoto =
    dresses.find((d) => d.category === current.category && d.image)?.image ||
    categoriesList.find((c) => c.id === current.category && c.image)?.image ||
    current.fallbackImage;

  useEffect(() => {
    setPreviewLoaded(false);
  }, [livePhoto]);

  return (
    <div className="glass-surface-dark relative flex flex-col items-center justify-between overflow-hidden rounded-3xl p-6 text-center text-ice-50 sm:p-8">
      <div className="glass-dot-matrix pointer-events-none absolute inset-0 opacity-20" />

      {/* Top Tag */}
      <div className="relative z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-glacier-200 backdrop-blur-md">
          <Sparkles className="h-3 w-3" />
          <span>Ravi Enterprises • New Kaanch Ghar</span>
        </span>
        <h2 className="mt-3 font-serif text-2xl font-medium text-white sm:text-3xl">
          {current.title}
        </h2>
        <p className="mt-1 text-xs text-glacier-200">{current.subtitle}</p>
      </div>

      {/* Frosted Glass Architectural Frame */}
      <div className="relative z-10 my-5 w-full max-w-sm overflow-hidden rounded-2xl border border-white/30 bg-ocean-950/70 p-2 shadow-glass">
        <div className="relative h-64 w-full overflow-hidden rounded-xl sm:h-72">
          <img
            ref={(el) => {
              if (el?.complete && el.naturalWidth > 0 && !previewLoaded) {
                setPreviewLoaded(true);
              }
            }}
            src={livePhoto}
            alt={current.label}
            onLoad={() => setPreviewLoaded(true)}
            onError={() => setPreviewLoaded(true)}
            className={`h-full w-full object-cover object-center transition-all duration-500 ${
              previewLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
          {!previewLoaded && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ocean-950 text-glacier-200">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          )}
        </div>
        <div className="flex items-center justify-between px-3 py-2 text-[11px] text-glacier-200">
          <span className="font-semibold text-white">{current.label}</span>
          <span>35+ Years Since 1990</span>
        </div>
      </div>

      {/* Clickable Category Selector Pills */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
        {SHOWROOM_STAGES.map((stage, idx) => (
          <button
            key={stage.id}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              idx === stageIdx
                ? "bg-white text-ocean-950 shadow-sm"
                : "border border-white/25 bg-white/10 text-ice-100 hover:border-white/50"
            }`}
          >
            {stage.label}
          </button>
        ))}
      </div>
    </div>
  );
}
