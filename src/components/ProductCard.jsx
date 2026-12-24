"use client";

import Link from "next/link";
import { ArrowUpRight, Camera, Trash2 } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { useStore } from "@/context/StoreContext";

export default function ProductCard({ product, theme = "dark" }) {
  const {
    isAdmin,
    setActiveImageAction,
    removeDressCard,
  } = useStore();
  const isDark = theme === "dark";

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
        isDark
          ? "glass-surface-dark hover:border-white/45"
          : "glass-surface-light hover:border-ocean-600/35"
      }`}
    >
      {/* Admin Delete Card Button */}
      {isAdmin && (
        <button
          type="button"
          onClick={() => removeDressCard(product.id)}
          aria-label={`Delete ${product.name} card`}
          title="Admin: Delete this card permanently"
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-red-300/70 bg-red-950/85 text-red-200 backdrop-blur-sm transition hover:bg-red-600 hover:text-white"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}

      {/* Product Visual */}
      <Link href={`/product/${product.slug}`} className="block overflow-hidden">
        <EditorialImage
          src={product.image}
          slotId={product.id}
          alt={product.name}
          slotLabel={product.imageSlot}
          motif={product.motif}
          variant={isDark ? "dark" : "light"}
          imgPosition="object-center"
          badgeText={product.categoryLabel}
          cardData={{
            kind: "dress",
            id: product.id,
            category: product.category,
            title: product.name,
            subtitle: product.fabric,
            occasion: product.occasion,
            description: product.description,
          }}
          lazy
          className="aspect-[4/5] w-full sm:aspect-[3/4]"
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <Link href={`/product/${product.slug}`}>
            <h3
              className={`font-serif text-lg font-semibold leading-snug transition ${
                isDark
                  ? "text-ice-50 group-hover:text-glacier-200"
                  : "text-ocean-950 group-hover:text-ocean-700"
              }`}
            >
              {product.name}
            </h3>
          </Link>
          <p
            className={`mt-1 line-clamp-1 text-xs font-medium leading-relaxed ${
              isDark ? "text-glacier-200" : "text-ocean-700"
            }`}
          >
            {product.fabric}
          </p>
          {product.description && (
            <p
              className={`mt-1.5 line-clamp-2 text-[11px] leading-relaxed ${
                isDark ? "text-ice-100/75" : "text-ink-muted"
              }`}
            >
              {product.description}
            </p>
          )}
        </div>

        <div
          className={`mt-4 flex items-center justify-between gap-2 border-t pt-3 ${
            isDark ? "border-white/15" : "border-ocean-900/10"
          }`}
        >
          <div className="min-w-0">
            <span
              className={`block truncate text-[11px] font-semibold uppercase tracking-wider ${
                isDark ? "text-glacier-200" : "text-ocean-800"
              }`}
            >
              {product.occasion}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {isAdmin && (
              <button
                type="button"
                onClick={() =>
                  setActiveImageAction({
                    slotId: product.id,
                    label: product.name,
                    src: product.image || "",
                    aspect: "3/4",
                    cardData: {
                      kind: "dress",
                      id: product.id,
                      category: product.category,
                      title: product.name,
                      subtitle: product.fabric,
                      occasion: product.occasion,
                      description: product.description,
                    },
                  })
                }
                title="Admin: Update Image, Crop, or Edit Text"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  isDark
                    ? "border border-white/30 bg-white/10 text-ice-50 hover:bg-white hover:text-ocean-950"
                    : "border border-ocean-900/20 bg-white/75 text-ocean-900 hover:bg-ocean-900 hover:text-white"
                }`}
              >
                <Camera className="h-3 w-3" />
                <span>Update</span>
              </button>
            )}
            <Link
              href={`/product/${product.slug}`}
              aria-label={`View ${product.name}`}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                isDark
                  ? "bg-white/15 text-ice-50 hover:bg-white hover:text-ocean-950"
                  : "bg-ocean-900/10 text-ocean-950 hover:bg-ocean-900 hover:text-white"
              }`}
            >
              <span>View</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
