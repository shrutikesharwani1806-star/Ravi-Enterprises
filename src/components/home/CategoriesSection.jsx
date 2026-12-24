"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crop,
  Pause,
  Play,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import ImageCropEditor from "@/components/owner/ImageCropEditor";
import { ALL_PRODUCTS_SERVICES_LIST, CATEGORIES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function CategoryCard({
  category,
  isFlowMode,
  isAdmin,
  onDeleteCustom,
  lazy = false,
}) {
  return (
    <div
      className={
        isFlowMode
          ? "w-[62vw] min-w-[185px] max-w-[250px] shrink-0 pr-3 sm:w-[28vw] sm:max-w-[235px] sm:pr-4 lg:w-[16.5vw] lg:max-w-[240px]"
          : "h-full"
      }
    >
      <div className="glass-surface-light group relative flex h-full flex-col overflow-hidden rounded-2xl transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-ocean-700/40">
        {isAdmin && category.isCustom && (
          <button
            type="button"
            onClick={() => onDeleteCustom(category.id)}
            aria-label={`Remove ${category.name}`}
            title="Admin: Remove this added card"
            className="absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-red-300 bg-red-50/95 text-red-700 shadow-sm transition hover:bg-red-600 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}

        <Link
          href={
            category.parentId
              ? `/shop?category=${category.parentId}&sub=${category.id}`
              : `/shop?category=${category.targetCategory || category.id}`
          }
          className="flex h-full flex-col"
        >
          <EditorialImage
            src={category.image}
            slotId={category.slotId}
            alt={category.name}
            slotLabel={category.imageSlot}
            motif={category.motif}
            variant="light"
            imgPosition="object-center"
            cardData={{
              kind: "slotText",
              id: category.slotId,
              title: category.name,
              subtitle: category.countLabel,
            }}
            showSlotHint={false}
            lazy={lazy}
            className="aspect-[4/5] w-full sm:aspect-[3/4]"
          />
          <div className="flex flex-1 flex-col justify-between p-3.5 text-center">
            <div>
              {category.parentLabel && (
                <span className="mb-1 inline-block rounded-full bg-ocean-900/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-ocean-800">
                  {category.parentLabel}
                </span>
              )}
              <h3 className="font-serif text-lg font-semibold text-ocean-950 group-hover:text-ocean-700">
                {category.name}
              </h3>
              <p className="mt-0.5 text-[11px] font-medium text-ink-muted">
                {category.countLabel}
              </p>
            </div>
            <span className="mt-2.5 inline-flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-ocean-800">
              <span>Explore</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function CategoriesSection() {
  const {
    categoriesList,
    isAdmin,
    addCustomCategory,
    removeCustomCategory,
  } = useStore();
  const scrollRef = useRef(null);
  const scrollPosRef = useRef(0);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });
  const interactCooldownRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isTrackVisible, setIsTrackVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [cardMode, setCardMode] = useState("category"); // "category" | "subcategory" | "card"
  const [cardName, setCardName] = useState("");
  const [cardSubtitle, setCardSubtitle] = useState("");
  const [cardTarget, setCardTarget] = useState(CATEGORIES[0].id);
  const [cardParentId, setCardParentId] = useState(CATEGORIES[0].id);
  const [cardImage, setCardImage] = useState("");
  const [cropSrc, setCropSrc] = useState("");
  const [subFilter, setSubFilter] = useState("all");

  const topCategories = categoriesList.filter((c) => !c.parentId);
  const subCategories = categoriesList.filter((c) => Boolean(c.parentId));
  const subGroups = [
    { id: "all", label: `All (${subCategories.length})` },
    { id: "plywood", label: "Plywood" },
    { id: "handles-locks", label: "Handles" },
    { id: "railings", label: "Railings" },
    { id: "modular-kitchen", label: "Modular Kitchen" },
  ];
  const filteredSubCategories =
    subFilter === "all"
      ? subCategories
      : subCategories.filter((s) => s.parentId === subFilter);

  const shouldFlow = topCategories.length > 8;
  const isAutoPaused = isHovered || isManualPaused || isDragging || isInteracting;

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
    }
  }, []);

  // Pause auto-scroll RAF when the horizontal track is offscreen so scrolling elsewhere stays 0% CPU
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !shouldFlow || isTouchDevice || typeof IntersectionObserver === "undefined") {
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setIsTrackVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shouldFlow, isTouchDevice]);

  const pauseBrieflyForManualInput = useCallback((ms = 800) => {
    setIsInteracting(true);
    if (interactCooldownRef.current) {
      clearTimeout(interactCooldownRef.current);
    }
    interactCooldownRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, ms);
  }, []);

  useEffect(() => {
    const handlePageScroll = () => pauseBrieflyForManualInput(250);
    window.addEventListener("scroll", handlePageScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handlePageScroll);
      if (interactCooldownRef.current) {
        clearTimeout(interactCooldownRef.current);
      }
    };
  }, [pauseBrieflyForManualInput]);

  // Smooth automatic horizontal scrolling (desktop only when visible & not paused; touch devices swipe natively)
  useEffect(() => {
    if (!shouldFlow || isTouchDevice || isAutoPaused || !isTrackVisible) return;
    const el = scrollRef.current;
    if (!el) return;

    scrollPosRef.current = el.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();
    let lastWritten = Math.round(el.scrollLeft);
    const speedPxPerSec = 46;

    const step = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        let nextPos = scrollPosRef.current + speedPxPerSec * dt;
        if (nextPos >= halfWidth) {
          nextPos -= halfWidth;
        }
        scrollPosRef.current = nextPos;
        const rounded = Math.round(nextPos);
        if (rounded !== lastWritten) {
          el.scrollLeft = rounded;
          lastWritten = rounded;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [shouldFlow, isAutoPaused, isTrackVisible, topCategories.length]);

  // Desktop click-and-drag horizontal manual scrolling
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      const el = scrollRef.current;
      if (!el || !dragStateRef.current.active) return;
      const dx = e.clientX - dragStateRef.current.startX;
      if (Math.abs(dx) > 5) {
        dragStateRef.current.didDrag = true;
      }
      const halfWidth = el.scrollWidth / 2;
      let target = dragStateRef.current.startScrollLeft - dx;
      if (halfWidth > 0) {
        if (target < 0) {
          target += halfWidth;
          dragStateRef.current.startScrollLeft += halfWidth;
        } else if (target >= halfWidth) {
          target -= halfWidth;
          dragStateRef.current.startScrollLeft -= halfWidth;
        }
      }
      el.scrollLeft = target;
      scrollPosRef.current = el.scrollLeft;
    };

    const handleMouseUp = () => {
      dragStateRef.current.active = false;
      setIsDragging(false);
      setTimeout(() => {
        dragStateRef.current.didDrag = false;
      }, 40);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const handleTrackMouseDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("button")) return;
    const el = scrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      didDrag: false,
    };
    setIsDragging(true);
  };

  const handleTrackClickCapture = (e) => {
    if (dragStateRef.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleTrackScroll = () => {
    if (isTouchDevice) return;
    const el = scrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
    }
    if (isAutoPaused) {
      scrollPosRef.current = el.scrollLeft;
    }
  };

  const handleManualStep = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    if (!isTouchDevice) {
      pauseBrieflyForManualInput(750);
      const halfWidth = el.scrollWidth / 2;
      if (direction < 0 && el.scrollLeft < 40 && halfWidth > 0) {
        el.scrollLeft += halfWidth;
        scrollPosRef.current = el.scrollLeft;
      }
    }
    el.scrollBy({ left: direction * 260, behavior: "smooth" });
  };

  const handleFilePick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setCropSrc(dataUrl);
    } catch {
      // ignore
    }
    e.target.value = "";
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!isAdmin || !cardName.trim() || !cardImage) return;
    const parentObj = topCategories.find((c) => c.id === cardParentId);
    const created = addCustomCategory({
      mode: cardMode,
      name: cardName,
      countLabel:
        cardSubtitle.trim() ||
        (cardMode === "subcategory"
          ? `${parentObj?.shortName || "Subcategory"}`
          : "Showroom Collection"),
      parentId: cardMode === "subcategory" ? cardParentId : "",
      parentLabel:
        cardMode === "subcategory" ? parentObj?.shortName || parentObj?.name || "" : "",
      targetCategory: cardMode === "card" ? cardTarget : undefined,
      image: cardImage,
    });
    if (created) {
      setCardName("");
      setCardSubtitle("");
      setCardImage("");
      setShowAddModal(false);
    }
  };

  return (
    <section className="glass-mist-band section-band royal-section-py relative text-ocean-950">
      <div className="glass-dot-matrix-dark pointer-events-none absolute inset-0 opacity-25" />

      <div className="royal-container relative">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean-700">
              Showroom Categories
            </p>
            <h2 className="fluid-section-title mt-1.5 font-serif font-medium text-ocean-950">
              Glass, Plywood, Laminates, Kitchens &amp; Hardware
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="fluid-subtitle max-w-md leading-relaxed text-ink-muted sm:text-right">
              Explore every architectural, hardware, glass, and modular interior
              line stocked at Ravi Enterprises, New Kaanch Ghar.
            </p>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-ocean-950 px-4 py-2 text-xs font-semibold text-white shadow-glass-light transition hover:bg-ocean-800"
              >
                <Plus className="h-3.5 w-3.5 text-glacier-200" />
                <span>
                  Add Category / Subcategory ({categoriesList.length})
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Dual Automatic + Manual Horizontal Scroll when > 8 cards; Static Grid when <= 8 */}
        {shouldFlow ? (
          <div className="mt-[4vh]">
            {/* Scroll Mode Indicator + Manual / Auto Controls */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="glass-surface-light inline-flex flex-wrap items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-ocean-950">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isAutoPaused ? "bg-amber-500" : "animate-pulse bg-emerald-600"
                  }`}
                />
                <span className="font-semibold uppercase tracking-wider text-ocean-900">
                  Auto &amp; Manual Scroll
                </span>
                <span className="text-ink-muted">
                  {isHovered
                    ? "• Paused on hover — drag, swipe, or use arrows"
                    : isManualPaused
                    ? "• Paused — drag, swipe, or use arrows to scroll manually"
                    : "• Automatic scroll active • Hover to pause • Drag or use arrows"}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setIsManualPaused((prev) => !prev)}
                  className="glass-surface-light inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-ocean-950 transition hover:bg-white"
                  aria-label={isManualPaused ? "Resume automatic scroll" : "Pause automatic scroll"}
                >
                  {isManualPaused ? (
                    <>
                      <Play className="h-3 w-3 fill-current" />
                      <span>Auto Scroll</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" />
                      <span>Pause Auto</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => handleManualStep(-1)}
                  aria-label="Scroll categories left manually"
                  title="Scroll Left Manually"
                  className="glass-surface-light flex h-8 w-8 items-center justify-center rounded-full text-ocean-950 transition hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => handleManualStep(1)}
                  aria-label="Scroll categories right manually"
                  title="Scroll Right Manually"
                  className="glass-surface-light flex h-8 w-8 items-center justify-center rounded-full text-ocean-950 transition hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocusCapture={() => setIsHovered(true)}
              onBlurCapture={() => setIsHovered(false)}
              onMouseDown={handleTrackMouseDown}
              onClickCapture={handleTrackClickCapture}
              onDragStart={(e) => e.preventDefault()}
              onTouchStart={() => {
                if (!isTouchDevice) pauseBrieflyForManualInput(1500);
              }}
              onTouchEnd={() => {
                if (!isTouchDevice) pauseBrieflyForManualInput(900);
              }}
              onWheel={(e) => {
                if (Math.abs(e.deltaX) > 0 || e.shiftKey) {
                  pauseBrieflyForManualInput(900);
                }
              }}
              onScroll={handleTrackScroll}
              className={`no-scrollbar flex select-none overflow-x-auto py-2 ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              <div className="flex shrink-0 items-stretch">
                {topCategories.map((category) => (
                  <CategoryCard
                    key={`flow-a-${category.id}`}
                    category={category}
                    isFlowMode
                    isAdmin={isAdmin}
                    onDeleteCustom={removeCustomCategory}
                  />
                ))}
              </div>
              {!isTouchDevice && (
                <div className="flex shrink-0 items-stretch" aria-hidden="true">
                  {topCategories.map((category) => (
                    <CategoryCard
                      key={`flow-b-${category.id}`}
                      category={category}
                      isFlowMode
                      lazy
                      isAdmin={isAdmin}
                      onDeleteCustom={removeCustomCategory}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div
            className={`mt-[4.5vh] grid grid-cols-2 gap-[3vw] sm:grid-cols-3 sm:gap-[2vw] md:grid-cols-4 ${
              topCategories.length === 8 ? "xl:grid-cols-8" : "xl:grid-cols-5"
            } xl:gap-[1.2vw]`}
          >
            {topCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                isFlowMode={false}
                isAdmin={isAdmin}
                onDeleteCustom={removeCustomCategory}
              />
            ))}
          </div>
        )}

        {/* Dedicated Brand & Product Subcategories Showcase (Plywood, Handles, Railings, Modular Kitchen) */}
        {subCategories.length > 0 && (
          <div className="glass-surface-light glass-panel-no-blur mt-12 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-ocean-900/10 pb-5 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ocean-700">
                  Featured Brand &amp; Product Subcategories
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-ocean-950 sm:text-3xl">
                  Plywood, Handles, Railings &amp; Modular Kitchens
                </h3>
              </div>

              <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
                {subGroups.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setSubFilter(grp.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      subFilter === grp.id
                        ? "bg-ocean-950 text-white shadow-glass-light"
                        : "border border-ocean-900/20 bg-white/70 text-ocean-950 hover:border-ocean-800"
                    }`}
                  >
                    {grp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {filteredSubCategories.map((sub) => (
                <div
                  key={sub.id}
                  className="glass-surface-light group relative flex flex-col overflow-hidden rounded-2xl transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-ocean-700/40"
                >
                  {isAdmin && sub.isCustom && (
                    <button
                      type="button"
                      onClick={() => removeCustomCategory(sub.id)}
                      aria-label={`Remove ${sub.name}`}
                      title="Admin: Delete subcategory"
                      className="absolute right-2 top-2 z-20 flex h-6 w-6 items-center justify-center rounded-full border border-red-300 bg-red-50/95 text-red-700 shadow-sm hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}

                  <Link
                    href={`/shop?category=${sub.parentId}&sub=${sub.id}`}
                    className="flex h-full flex-col"
                  >
                    <div className="relative">
                      <EditorialImage
                        src={sub.image}
                        slotId={sub.slotId}
                        alt={sub.name}
                        slotLabel={sub.imageSlot || sub.name}
                        motif={sub.motif || "plywood"}
                        variant="light"
                        aspect="3/4"
                        imgPosition="object-center"
                        cardData={{
                          kind: "slotText",
                          id: sub.slotId,
                          title: sub.name,
                          subtitle: sub.countLabel,
                        }}
                        showSlotHint={false}
                        className="aspect-[3/4] w-full"
                      />
                      {sub.brandCode && (
                        <span className="pointer-events-none absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/50 bg-ocean-950/85 font-serif text-[10px] font-bold tracking-wider text-ice-50 shadow-sm backdrop-blur-sm">
                          {sub.brandCode}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3 text-center">
                      <div>
                        <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ocean-700">
                          {sub.parentLabel}
                        </span>
                        <h4 className="mt-0.5 line-clamp-2 font-serif text-base font-semibold leading-snug text-ocean-950 group-hover:text-ocean-700">
                          {sub.name}
                        </h4>
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-ink-muted">
                          {sub.countLabel}
                        </p>
                      </div>
                      <span className="mt-2 inline-flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ocean-800">
                        <span>Explore</span>
                        <ArrowRight className="h-2.5 w-2.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Complete 18-Point Product & Service Frosted Directory */}
        <div className="glass-surface-light glass-panel-no-blur mt-12 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-ocean-900/10 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ocean-700">
                Complete Showroom Directory • 18 Categories
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-ocean-950 sm:text-3xl">
                Everything Available at Ravi Enterprises
              </h3>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-800 hover:text-ocean-950"
            >
              <span>Filter All in Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_PRODUCTS_SERVICES_LIST.map((entry) => (
              <Link
                key={entry.number}
                href={`/shop?category=${entry.category}`}
                className="group flex items-start gap-3 rounded-2xl border border-white/70 bg-white/55 p-3.5 transition hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-card"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ocean-900 text-[11px] font-semibold text-white">
                  {entry.number}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-serif text-lg font-semibold leading-snug text-ocean-950 group-hover:text-ocean-700">
                    <span className="truncate">{entry.name}</span>
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-ocean-600 opacity-75" />
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted">
                    {entry.detail}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Admin Add Category / Subcategory Modal */}
      {isAdmin && showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-950/75 p-4 backdrop-blur-md">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/20 bg-ocean-950 p-6 text-ice-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-glacier-200">
                  Admin Only • Categories &amp; Subcategories
                </p>
                <h3 className="font-serif text-xl text-white">
                  Add Category, Subcategory or Card
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-full p-1.5 text-ice-200 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  What do you want to create?
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-xl border border-white/20 bg-white/10 p-1">
                  {[
                    { id: "category", label: "New Category" },
                    { id: "subcategory", label: "Subcategory" },
                    { id: "card", label: "Link Card" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCardMode(opt.id)}
                      className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
                        cardMode === opt.id
                          ? "bg-white text-ocean-950"
                          : "text-ice-100 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Card Image *
                </label>
                {cardImage && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-white/25 bg-ocean-950">
                    <img
                      src={cardImage}
                      alt="Category preview"
                      className="h-44 w-full object-cover object-center"
                    />
                  </div>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-ocean-950 hover:bg-ice-100">
                    <Camera className="h-4 w-4" />
                    <span>
                      {cardImage ? "Upload Different Photo" : "Choose & Crop Photo"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFilePick}
                      className="hidden"
                    />
                  </label>
                  {cardImage && (
                    <button
                      type="button"
                      onClick={() => setCropSrc(cardImage)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 px-3 py-2 text-xs font-medium text-ice-100 hover:bg-white/15"
                    >
                      <Crop className="h-3.5 w-3.5" />
                      <span>Re-Crop</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  {cardMode === "subcategory" ? "Subcategory Name *" : "Category Title *"}
                </label>
                <input
                  type="text"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder={
                    cardMode === "subcategory"
                      ? "e.g. Frosted Glass Doors / Edge-Band Tape"
                      : "e.g. Toughened Glass / PVC Louvers"
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Short Sub-Label
                </label>
                <input
                  type="text"
                  value={cardSubtitle}
                  onChange={(e) => setCardSubtitle(e.target.value)}
                  placeholder="e.g. Genuine Brand Stock"
                  className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              {cardMode === "subcategory" && (
                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Parent Category *
                  </label>
                  <select
                    value={cardParentId}
                    onChange={(e) => setCardParentId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-ocean-900 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {topCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {cardMode === "card" && (
                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Opens Showcase Category
                  </label>
                  <select
                    value={cardTarget}
                    onChange={(e) => setCardTarget(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-ocean-900 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {categoriesList.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.parentLabel ? `${c.parentLabel} → ${c.name}` : c.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={!cardImage || !cardName.trim()}
                className="w-full rounded-xl bg-white py-2.5 text-sm font-semibold text-ocean-950 transition hover:bg-ice-100 disabled:opacity-50"
              >
                {cardMode === "subcategory"
                  ? "Add Subcategory & Card"
                  : cardMode === "category"
                  ? "Add New Category & Card"
                  : "Add Card to Section"}
              </button>
            </form>
          </div>
        </div>
      )}

      {cropSrc && (
        <ImageCropEditor
          src={cropSrc}
          initialAspect="3/4"
          title="Crop Category Card Image"
          onCancel={() => setCropSrc("")}
          onApply={(cropped) => {
            setCardImage(cropped);
            setCropSrc("");
          }}
        />
      )}
    </section>
  );
}
