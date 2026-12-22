"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Layers, Loader2 } from "lucide-react";
import { CONSTANT_SLOT_IDS } from "@/data/railDefaults";
import { useStore } from "@/context/StoreContext";
import { resolveOptimizedImageSrc } from "@/lib/imageUrl";

const MOTIF_TITLES = {
  glass: "Architectural Glass Work",
  plywood: "Century & Greenply Plywood",
  laminate: "Decorative Laminates",
  louvers: "Charcoal Louvers & PVC",
  handles: "Designer Door & Cabinet Handles",
  locks: "Pearl & Godrej Mortise Locks",
  kitchen: "Sleek & Hettich Kitchen",
  railing: "SS Glass & Aluminium Railing",
  doors: "WPC & Flush Doors",
  bath: "Luxury Bath Accessories",
  interior: "Home Interior & ACP",
  owner: "Showroom Leadership",
};

export default function EditorialImage({
  src,
  alt,
  slotId,
  slotLabel,
  motif = "glass",
  variant = "dark",
  className = "",
  imgPosition = "object-center",
  aspect = "3/4",
  cardData = null,
  badgeText,
  showSlotHint = true,
  priority = false,
}) {
  const { isOwnerLoggedIn, setActiveImageAction, slotTextOverrides, storeLoaded } =
    useStore();
  const [pressing, setPressing] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef(null);
  const timerRef = useRef(null);
  const longPressFiredRef = useRef(false);

  const resolvedSrc = resolveOptimizedImageSrc(src, priority ? 1200 : 900);

  useEffect(() => {
    setImgError(false);
    if (
      resolvedSrc &&
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [resolvedSrc]);

  const isConstantSlot = Boolean(slotId && CONSTANT_SLOT_IDS.includes(slotId));
  const canAdminManage = Boolean(isOwnerLoggedIn && slotId && !isConstantSlot);
  const savedFocalPosition = slotId
    ? slotTextOverrides?.[slotId]?.focalPosition
    : undefined;
  const savedLaptopFocal = slotId
    ? slotTextOverrides?.[slotId]?.laptopFocalPosition
    : undefined;
  const isOwnerUploadedCrop = Boolean(
    src &&
      (src.startsWith("data:") ||
        src.startsWith("/uploads/") ||
        src.startsWith("/api/media/") ||
        src.includes("res.cloudinary.com"))
  );
  const laptopWantsCover = Boolean(
    savedLaptopFocal && savedLaptopFocal !== "contain"
  );

  const defaultImgPosition =
    imgPosition === "object-bottom"
      ? "50% 100%"
      : imgPosition === "object-top"
      ? "50% 0%"
      : imgPosition === "object-center"
      ? "50% 50%"
      : imgPosition?.startsWith("object-[")
      ? imgPosition.slice(8, -1).replace(/_/g, " ")
      : "50% 35%";

  const startPress = () => {
    if (!canAdminManage) return;
    longPressFiredRef.current = false;
    setPressing(true);
    timerRef.current = setTimeout(() => {
      longPressFiredRef.current = true;
      setPressing(false);
      setActiveImageAction({
        slotId,
        label: alt || slotLabel || slotId,
        src: src || "",
        aspect,
        cardData,
      });
    }, 550);
  };

  const cancelPress = () => {
    setPressing(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleClickCapture = (e) => {
    if (longPressFiredRef.current) {
      e.preventDefault();
      e.stopPropagation();
      longPressFiredRef.current = false;
    }
  };

  if (!src && !storeLoaded && slotId && !isConstantSlot) {
    const isDarkLoader = variant === "dark";
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden ${
          isDarkLoader
            ? "bg-ocean-950/85 text-glacier-200"
            : "bg-ice-200/80 text-ocean-900"
        } ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-transparent via-white/10 to-transparent" />
        <Loader2 className="relative z-10 h-6 w-6 animate-spin" />
        <span className="relative z-10 mt-2 text-[10px] font-medium uppercase tracking-[0.18em] opacity-80">
          Loading...
        </span>
      </div>
    );
  }

  if (!src && canAdminManage) {
    return (
      <div
        tabIndex={0}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setActiveImageAction({
            slotId,
            label: alt || slotLabel || slotId,
            src: "",
            aspect,
            cardData,
          });
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActiveImageAction({
              slotId,
              label: alt || slotLabel || slotId,
              src: "",
              aspect,
              cardData,
            });
          }
        }}
        className={`relative flex cursor-pointer flex-col items-center justify-center overflow-hidden border-2 border-dashed border-white/45 bg-ocean-950/80 text-ice-50 backdrop-blur-md transition hover:border-white hover:bg-ocean-900 ${className}`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/10 text-ice-50 shadow-glass">
          <Camera className="h-7 w-7" />
        </div>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-glacier-200">
          Add Image
        </p>
        <p className="mt-1 px-4 text-center text-[11px] text-ice-100/70">
          Tap camera to upload &amp; crop
        </p>
      </div>
    );
  }

  if (resolvedSrc && !imgError) {
    return (
      <div
        onPointerDown={startPress}
        onPointerUp={cancelPress}
        onPointerLeave={cancelPress}
        onPointerCancel={cancelPress}
        onClickCapture={handleClickCapture}
        onContextMenu={(e) => {
          if (canAdminManage) {
            e.preventDefault();
            setActiveImageAction({
              slotId,
              label: alt || slotLabel || slotId,
              src,
              aspect,
              cardData,
            });
          }
        }}
        title={canAdminManage ? "Admin: Long-press to Delete, Crop, or Edit" : undefined}
        className={`relative overflow-hidden ${
          pressing ? "ring-4 ring-white/70" : ""
        } ${canAdminManage ? "select-none" : ""} ${className}`}
      >
        <img
          ref={imgRef}
          src={resolvedSrc}
          alt={alt || MOTIF_TITLES[motif] || "Ravi Enterprises"}
          draggable={false}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "low"}
          onLoad={() => setImgLoaded(true)}
          onError={() => {
            setImgError(true);
            setImgLoaded(true);
          }}
          style={{
            "--lss-pos-mobile": savedFocalPosition || defaultImgPosition,
            "--lss-pos-laptop": laptopWantsCover
              ? savedLaptopFocal
              : savedFocalPosition || defaultImgPosition,
          }}
          className={`lss-responsive-img-pos h-full w-full ${
            isOwnerUploadedCrop
              ? laptopWantsCover
                ? "bg-ocean-950/95 object-contain md:object-cover"
                : "bg-ocean-950/95 object-contain"
              : `object-cover ${savedFocalPosition || laptopWantsCover ? "" : imgPosition}`
          } transition-all duration-300 group-hover:scale-105 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        {!imgLoaded && (
          <div
            className={`pointer-events-none absolute inset-0 z-10 animate-pulse ${
              variant === "dark"
                ? "bg-gradient-to-br from-ocean-950/85 via-ocean-900/70 to-ocean-950/85"
                : "bg-gradient-to-br from-ice-200/85 via-white/60 to-ice-200/85"
            }`}
          />
        )}
        {badgeText && (
          <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-ocean-950/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ice-50 backdrop-blur-md">
            {badgeText}
          </span>
        )}
        {canAdminManage && (
          <span
            tabIndex={0}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setActiveImageAction({
                slotId,
                label: alt || slotLabel || slotId,
                src,
                aspect,
                cardData,
              });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                setActiveImageAction({
                  slotId,
                  label: alt || slotLabel || slotId,
                  src,
                  aspect,
                  cardData,
                });
              }
            }}
            title="Admin: Change, Crop (Top/Middle/Bottom), or Delete Image"
            className="absolute bottom-2.5 right-2.5 z-20 inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/45 bg-ocean-950/80 px-2.5 py-1 text-[10px] font-semibold text-ice-50 shadow-glass backdrop-blur-md transition hover:bg-white hover:text-ocean-950"
          >
            <Camera className="h-3 w-3" />
            <span>Edit / Crop</span>
          </span>
        )}
      </div>
    );
  }

  const isDark = variant === "dark";

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden select-none ${
        isDark
          ? "bg-gradient-to-br from-ocean-700 via-ocean-900 to-ocean-950 text-ice-50"
          : "bg-gradient-to-br from-ice-50 via-ice-200 to-glacier-200 text-ocean-900"
      } ${className}`}
    >
      {badgeText && (
        <span
          className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur-md ${
            isDark
              ? "border border-white/25 bg-ocean-950/65 text-glacier-200"
              : "border border-ocean-900/15 bg-white/75 text-ocean-900"
          }`}
        >
          {badgeText}
        </span>
      )}

      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <div
          className={`mb-3 flex h-11 w-11 items-center justify-center rounded-full border ${
            isDark
              ? "border-white/30 bg-white/10 text-ice-50"
              : "border-ocean-800/20 bg-white/70 text-ocean-900"
          }`}
        >
          <Layers className="h-4 w-4" />
        </div>
        <p className="font-serif text-lg font-medium tracking-wide">
          {alt || MOTIF_TITLES[motif] || "Ravi Enterprises"}
        </p>
        {showSlotHint && (
          <p
            className={`mt-1.5 rounded-full px-2.5 py-0.5 text-[10px] tracking-wider ${
              isDark
                ? "bg-ocean-950/60 text-ice-200/80"
                : "bg-white/70 text-ink-muted"
            }`}
          >
            {slotLabel ? `Photo Slot: ${slotLabel}` : "Showroom Showcase"}
          </p>
        )}
      </div>
    </div>
  );
}
