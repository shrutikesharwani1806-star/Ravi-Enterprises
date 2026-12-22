"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Crop, RotateCcw, X, ZoomIn } from "lucide-react";

const ASPECT_OPTIONS = [
  { id: "16/9", label: "Wide Cover (16:9)", ratio: 16 / 9 },
  { id: "4/3", label: "Showroom Card (4:3)", ratio: 4 / 3 },
  { id: "3/4", label: "Portrait Card (3:4)", ratio: 3 / 4 },
  { id: "1/1", label: "Square (1:1)", ratio: 1 },
  { id: "original", label: "Original Shape", ratio: null },
];

const LAPTOP_FOCUS_OPTIONS = [
  { id: "50% 0%", label: "Top" },
  { id: "50% 25%", label: "Upper Mid" },
  { id: "50% 50%", label: "Middle" },
  { id: "50% 75%", label: "Lower Mid" },
  { id: "50% 100%", label: "Bottom" },
  { id: "contain", label: "Full Uncut" },
];

export default function ImageCropEditor({
  src,
  initialAspect = "3/4",
  title = "Crop & Frame Product Image",
  onCancel,
  onApply,
}) {
  const [aspectId, setAspectId] = useState(initialAspect);
  const [laptopFocus, setLaptopFocus] = useState("contain");
  const [zoom, setZoom] = useState(1.0);
  const [panX, setPanX] = useState(0.5);
  const [panY, setPanY] = useState(0.5);
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0.5, panY: 0.5 });
  const frameRef = useRef(null);

  const selectedOpt = ASPECT_OPTIONS.find((a) => a.id === aspectId);
  const targetAspect =
    selectedOpt?.ratio ??
    (naturalSize.w && naturalSize.h ? naturalSize.w / naturalSize.h : 4 / 3);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setNaturalSize({
        w: img.naturalWidth || 960,
        h: img.naturalHeight || 1280,
      });
    };
    img.src = src;
  }, [src]);

  const getCropMetrics = () => {
    const natW = naturalSize.w || 960;
    const natH = naturalSize.h || 1280;
    const natAspect = natW / natH;

    let baseCropW;
    let baseCropH;
    if (natAspect > targetAspect) {
      baseCropH = natH;
      baseCropW = natH * targetAspect;
    } else {
      baseCropW = natW;
      baseCropH = natW / targetAspect;
    }

    const cropW = baseCropW / zoom;
    const cropH = baseCropH / zoom;
    const sx = (natW - cropW) * panX;
    const sy = (natH - cropH) * panY;

    return { natW, natH, cropW, cropH, sx, sy };
  };

  const metrics = getCropMetrics();

  const handlePointerDown = (e) => {
    e.preventDefault();
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX,
      panY,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragging || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const dx = (e.clientX - dragStartRef.current.x) / rect.width;
    const dy = (e.clientY - dragStartRef.current.y) / rect.height;

    const nextX = Math.min(1, Math.max(0, dragStartRef.current.panX - dx));
    const nextY = Math.min(1, Math.max(0, dragStartRef.current.panY - dy));
    setPanX(nextX);
    setPanY(nextY);
  };

  const handlePointerUp = () => setDragging(false);

  const handleReset = () => {
    setZoom(1.0);
    setPanX(0.5);
    setPanY(0.5);
  };

  const handleApplyCrop = () => {
    const runExport = (useCors) => {
      const img = new Image();
      if (useCors) {
        img.crossOrigin = "anonymous";
      }
      img.onload = () => {
        try {
          const natW = img.naturalWidth || metrics.natW;
          const natH = img.naturalHeight || metrics.natH;
          const natAspect = natW / natH;
          const baseH = natAspect > targetAspect ? natH : natW / targetAspect;
          const baseW = natAspect > targetAspect ? natH * targetAspect : natW;
          const cropW = baseW / zoom;
          const cropH = baseH / zoom;
          const sx = (natW - cropW) * panX;
          const sy = (natH - cropH) * panY;

          const outW = Math.min(720, Math.max(120, Math.round(cropW)));
          const outH = Math.max(120, Math.round(outW / targetAspect));

          const canvas = document.createElement("canvas");
          canvas.width = outW;
          canvas.height = outH;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, outW, outH);
          const focalCss = `${Math.round(panX * 100)}% ${Math.round(panY * 100)}%`;
          const laptopFocalCss =
            laptopFocus === "contain" ? "contain" : laptopFocus;
          onApply(canvas.toDataURL("image/jpeg", 0.78), focalCss, laptopFocalCss);
        } catch {
          onApply(
            src,
            `${Math.round(panX * 100)}% ${Math.round(panY * 100)}%`,
            laptopFocus === "contain" ? "contain" : laptopFocus
          );
        }
      };
      img.onerror = () => {
        if (useCors) {
          runExport(false);
        } else {
          onApply(
            src,
            `${Math.round(panX * 100)}% ${Math.round(panY * 100)}%`,
            laptopFocus === "contain" ? "contain" : laptopFocus
          );
        }
      };
      img.src = src;
    };
    runExport(!src?.startsWith("data:"));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-950/80 p-4 backdrop-blur-md">
      <div className="glass-surface-dark max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 text-ice-50 sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3">
          <div className="flex items-center gap-2">
            <Crop className="h-5 w-5 text-glacier-200" />
            <h3 className="font-serif text-xl text-white">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full p-1.5 text-ice-200 hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2.5 text-xs text-ice-200/80">
          Drag the image or use the sliders below to frame the exact product
          detail you want to highlight.
        </p>

        {/* Aspect Ratio Selector */}
        <div className="mt-3 flex flex-wrap gap-2">
          {ASPECT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setAspectId(opt.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                aspectId === opt.id
                  ? "bg-white text-ocean-950"
                  : "border border-white/25 bg-white/10 text-ice-100 hover:border-white/50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Interactive Crop Preview Window */}
        <div className="mt-4 flex justify-center rounded-2xl bg-ocean-950/70 p-4">
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            style={{
              aspectRatio: String(targetAspect),
              width:
                targetAspect >= 1 ? "min(100%, 340px)" : "min(100%, 255px)",
            }}
            className={`relative select-none overflow-hidden rounded-2xl border-2 border-white/60 shadow-glass ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {naturalSize.w > 0 && (
              <img
                src={src}
                alt="Crop preview"
                draggable={false}
                style={{
                  position: "absolute",
                  maxWidth: "none",
                  width: `${(metrics.natW / metrics.cropW) * 100}%`,
                  height: `${(metrics.natH / metrics.cropH) * 100}%`,
                  left: `${-(metrics.sx / metrics.cropW) * 100}%`,
                  top: `${-(metrics.sy / metrics.cropH) * 100}%`,
                }}
              />
            )}

            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
              {[...Array(9)].map((_, idx) => (
                <div key={idx} className="border border-white/15" />
              ))}
            </div>
          </div>
        </div>

        {/* Zoom & Presets */}
        <div className="mt-4 space-y-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs">
          <div>
            <span className="block font-medium text-glacier-200">
              Quick Frame Position
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                { label: "Top", x: panX, y: 0 },
                { label: "Middle", x: 0.5, y: 0.5 },
                { label: "Bottom", x: panX, y: 1 },
                { label: "Left Side", x: 0, y: panY },
                { label: "Center", x: 0.5, y: panY },
                { label: "Right Side", x: 1, y: panY },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setPanX(preset.x);
                    setPanY(preset.y);
                  }}
                  className="rounded-lg border border-white/25 bg-ocean-950/60 px-2.5 py-1 text-[11px] font-medium text-ice-100 transition hover:bg-white hover:text-ocean-950"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-medium text-glacier-200">
              Laptop &amp; Tablet Display Focus
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {LAPTOP_FOCUS_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLaptopFocus(opt.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                    laptopFocus === opt.id
                      ? "bg-white text-ocean-950"
                      : "border border-white/25 bg-ocean-950/60 text-ice-100 hover:border-white/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium text-glacier-200">
                <ZoomIn className="h-3.5 w-3.5" />
                Zoom ({zoom.toFixed(2)}x)
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[11px] text-ice-200/80 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
            <input
              type="range"
              min="1"
              max="2.8"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <span className="block font-medium text-ice-100">
                Reveal Left ↔ Right ({Math.round(panX * 100)}%)
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={panX}
                onChange={(e) => setPanX(parseFloat(e.target.value))}
                className="mt-1 w-full accent-white"
              />
            </div>
            <div>
              <span className="block font-medium text-ice-100">
                Reveal Top ↕ Bottom ({Math.round(panY * 100)}%)
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={panY}
                onChange={(e) => setPanY(parseFloat(e.target.value))}
                className="mt-1 w-full accent-white"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-ice-200 hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApplyCrop}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-ocean-950 hover:bg-ice-100"
          >
            <Check className="h-4 w-4" />
            <span>Apply Crop</span>
          </button>
        </div>
      </div>
    </div>
  );
}
