"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Camera, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import ImageCropEditor from "@/components/owner/ImageCropEditor";
import { useStore } from "@/context/StoreContext";

function getCircularOffset(index, activeIndex, total) {
  let diff = (index - activeIndex) % total;
  if (diff < 0) diff += total;
  if (diff > total / 2) diff -= total;
  return diff;
}

export default function ClothCarouselRail() {
  const { railCards, isAdmin, addRailCard } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cropModal, setCropModal] = useState(null);
  const prevOffsetsRef = useRef({});

  const total = railCards.length;

  useEffect(() => {
    if (total > 0 && activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [total, activeIndex]);

  useEffect(() => {
    if (total === 0) return;
    const nextMap = {};
    railCards.forEach((card, index) => {
      nextMap[card.id] = getCircularOffset(index, activeIndex, total);
    });
    prevOffsetsRef.current = nextMap;
  }, [activeIndex, railCards, total]);

  useEffect(() => {
    if (paused || total <= 1 || cropModal) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2600);
    return () => clearInterval(timer);
  }, [paused, total, cropModal]);

  const autoFitRailImage = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Read error"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const w = Math.min(720, Math.max(240, img.naturalWidth || 720));
          const h = Math.max(
            240,
            Math.round((w * (img.naturalHeight || 960)) / (img.naturalWidth || 720))
          );
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

  const handleQuickAddFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) return;
    if (files.length === 1) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setCropModal({
            src: reader.result,
            title: "Crop & Add to Showroom Rail",
          });
        }
      };
      reader.readAsDataURL(files[0]);
      return;
    }
    for (const file of files) {
      try {
        const fitted = await autoFitRailImage(file);
        const cleanTitle = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
        addRailCard({
          badge: "Showroom Highlight",
          title: cleanTitle || "Showroom Display",
          subtitle: "Ravi Enterprises",
          category: "glass-work",
          image: fitted,
        });
      } catch {
        // skip unreadable file
      }
    }
    setActiveIndex(total);
  };

  const step = (delta) => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  if (total === 0) {
    return (
      <div className="glass-surface-dark relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-center">
        <div className="flex h-[220px] flex-col items-center justify-center sm:h-[270px]">
          <p className="font-serif text-xl text-white">Showroom Display Rail</p>
          <p className="mt-1.5 max-w-xs text-xs text-ice-200/80">
            {isAdmin
              ? "Upload & crop showroom photos below to start the rotating showcase rail."
              : "Live showroom highlights uploaded by our team will appear here."}
          </p>
          {isAdmin && (
            <label className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ocean-950 shadow-sm transition hover:bg-ice-100">
              <Camera className="h-3.5 w-3.5" />
              <Plus className="-ml-0.5 h-3 w-3" />
              <span>Add Timeline Photo(s)</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  handleQuickAddFiles(e.target.files);
                  e.target.value = "";
                }}
                className="hidden"
              />
            </label>
          )}
        </div>
        {cropModal && (
          <ImageCropEditor
            src={cropModal.src}
            initialAspect="3/4"
            title={cropModal.title}
            onCancel={() => setCropModal(null)}
            onApply={(croppedDataUrl) => {
              const added = addRailCard({
                badge: "Showroom Highlight",
                title: "Showroom Display",
                subtitle: "Ravi Enterprises",
                category: "glass-work",
                image: croppedDataUrl,
              });
              if (added) {
                setActiveIndex(0);
              }
              setCropModal(null);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className="glass-surface-dark relative flex flex-col justify-between overflow-hidden rounded-3xl p-4 sm:p-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto flex h-[310px] w-full items-center justify-center overflow-hidden sm:h-[330px] lg:h-[345px]">
        {railCards.map((card, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          const prevOffset = prevOffsetsRef.current[card.id] ?? offset;

          const isWrappingBack =
            Math.abs(offset - prevOffset) > 2 ||
            (Math.abs(offset) >= 2 && Math.abs(prevOffset) >= 2);

          let translateX = "0%";
          let scale = 1;
          let opacity = 1;
          let zIndex = 30;

          if (offset === 0) {
            translateX = "0%";
            scale = 1;
            opacity = 1;
            zIndex = 30;
          } else if (offset === 1) {
            translateX = "70%";
            scale = 0.82;
            opacity = 0.72;
            zIndex = 20;
          } else if (offset === -1) {
            translateX = "-70%";
            scale = 0.82;
            opacity = 0.72;
            zIndex = 20;
          } else if (offset > 1) {
            translateX = "135%";
            scale = 0.68;
            opacity = 0;
            zIndex = 10;
          } else {
            translateX = "-135%";
            scale = 0.68;
            opacity = 0;
            zIndex = 10;
          }

          return (
            <Link
              key={card.id}
              href={`/shop?category=${card.category || "glass-work"}`}
              aria-label={card.title}
              style={{
                transform: `translateX(${translateX}) scale(${scale})`,
                opacity,
                zIndex,
                transition: isWrappingBack
                  ? "none"
                  : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease",
                pointerEvents: Math.abs(offset) <= 1 ? "auto" : "none",
              }}
              className={`group absolute block aspect-[3/4] w-[48vw] min-w-[170px] max-w-[215px] overflow-hidden rounded-2xl border bg-ocean-950 shadow-glass sm:w-[205px] ${
                offset === 0
                  ? "border-white/60"
                  : "border-white/25 hover:border-white/50"
              }`}
            >
              <EditorialImage
                src={card.image}
                slotId={card.id}
                alt={card.title}
                variant="dark"
                showSlotHint={false}
                cardData={{
                  kind: "rail",
                  id: card.id,
                  title: card.title,
                  subtitle: card.subtitle,
                  badge: card.badge,
                }}
                className="h-full w-full"
              />
            </Link>
          );
        })}
      </div>

      {/* Controls & Dots */}
      <div className="mt-4 flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => step(-1)}
          aria-label="Previous slide"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-ice-50 transition hover:bg-white hover:text-ocean-950"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {total <= 10 ? (
            railCards.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-5 bg-white"
                    : "w-1.5 bg-white/35 hover:bg-white/65"
                }`}
              />
            ))
          ) : (
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wider text-ice-50">
              Showcase {activeIndex + 1} / {total}
            </span>
          )}
        </div>

        <button
          type="button"
          suppressHydrationWarning
          onClick={() => step(1)}
          aria-label="Next slide"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-ice-50 transition hover:bg-white hover:text-ocean-950"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {isAdmin && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3">
          <span className="text-[11px] text-ice-200/80">
            {total} Showroom Photos
          </span>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ocean-950 shadow-sm transition hover:bg-ice-100">
            <Camera className="h-3.5 w-3.5" />
            <Plus className="-ml-0.5 h-3 w-3" />
            <span>Add Timeline Photo(s)</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => {
                handleQuickAddFiles(e.target.files);
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>
        </div>
      )}

      {cropModal && (
        <ImageCropEditor
          src={cropModal.src}
          initialAspect="3/4"
          title={cropModal.title}
          onCancel={() => setCropModal(null)}
          onApply={(croppedDataUrl) => {
            const added = addRailCard({
              badge: "Showroom Highlight",
              title: "Showroom Display",
              subtitle: "Ravi Enterprises",
              category: "glass-work",
              image: croppedDataUrl,
            });
            if (added) {
              setActiveIndex(total);
            }
            setCropModal(null);
          }}
        />
      )}
    </div>
  );
}
