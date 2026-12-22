"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import ProductCard from "@/components/ProductCard";
import { STORE_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function ProductDetailPage({ params }) {
  const { slug } = use(params);
  const { dresses } = useStore();
  const product = dresses.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="glass-mist-band min-h-[75vh] px-[4vw] py-[12vh] text-center">
        <h1 className="font-serif text-3xl text-ocean-950">
          Product Not Found
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          The product you are looking for may have moved to another category.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  const related = dresses
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const whatsappText = encodeURIComponent(
    `Namaste Ravi Enterprises (New Kaanch Ghar), I saw "${product.name}" (${product.categoryLabel}) on your website and would like to inquire about rates and availability.`
  );

  return (
    <div className="glass-mist-band text-ocean-950">
      <div className="royal-container py-[4.5vh]">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ocean-950">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-ocean-950"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="truncate font-semibold text-ocean-950">
            {product.name}
          </span>
        </div>

        {/* Main Showcase Detail Grid */}
        <div className="mt-[3.5vh] grid grid-cols-1 gap-[4.5vh] lg:grid-cols-12 lg:gap-[3.5vw]">
          {/* Left Gallery */}
          <div className="space-y-4 lg:col-span-6">
            <div className="glass-surface-dark overflow-hidden rounded-3xl p-2">
              <EditorialImage
                src={product.image}
                slotId={product.id}
                alt={product.name}
                slotLabel={product.imageSlot}
                motif={product.motif}
                variant="dark"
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
                className="aspect-[4/4] max-h-[75vh] w-full rounded-2xl sm:aspect-[3/4]"
              />
            </div>
          </div>

          {/* Right Product Details */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ocean-700">
              {product.categoryLabel} • {product.occasion}
            </p>
            <h1 className="fluid-section-title mt-2 font-serif font-medium text-ocean-950">
              {product.name}
            </h1>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-ocean-900/20 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-ocean-950 backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-ocean-700" />
              <span>Genuine Stock • Material Dispatched on Time</span>
            </div>

            <p className="fluid-subtitle mt-5 leading-relaxed text-ink-muted">
              {product.description}
            </p>

            {/* Technical Specs */}
            <div className="glass-surface-light mt-6 grid grid-cols-1 gap-4 rounded-2xl p-5 text-xs sm:grid-cols-2">
              <div>
                <span className="block text-ink-muted">Brands / Material</span>
                <span className="mt-0.5 block text-sm font-semibold text-ocean-950">
                  {product.fabric}
                </span>
              </div>
              <div>
                <span className="block text-ink-muted">Finish / Specs</span>
                <span className="mt-0.5 block text-sm font-semibold text-ocean-950">
                  {product.work}
                </span>
              </div>
              <div>
                <span className="block text-ink-muted">Colors &amp; Variants</span>
                <span className="mt-0.5 block text-sm font-semibold text-ocean-950">
                  {product.color}
                </span>
              </div>
              <div>
                <span className="block text-ink-muted">Sizes / Supply</span>
                <span className="mt-0.5 block text-sm font-semibold text-ocean-950">
                  {product.blouse}
                </span>
              </div>
            </div>

            {/* Inquiry Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${STORE_INFO.whatsapp}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ocean-950 px-6 py-3.5 text-sm font-semibold text-white shadow-glass-light transition hover:bg-ocean-800"
              >
                <MessageCircle className="h-4 w-4 text-glacier-200" />
                <span>Get Best Rate on WhatsApp</span>
              </a>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`tel:+91${STORE_INFO.phone}`}
                className="flex items-center justify-center gap-2 rounded-full border border-ocean-900/20 bg-white/70 px-4 py-3 text-xs font-semibold text-ocean-950 transition hover:bg-white"
              >
                <Phone className="h-4 w-4 text-ocean-800" />
                <span>Call {STORE_INFO.phone}</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 rounded-full border border-ocean-900/20 bg-white/70 px-4 py-3 text-xs font-semibold text-ocean-950 transition hover:bg-white"
              >
                <MapPin className="h-4 w-4 text-ocean-800" />
                <span>Visit Burhar Showroom</span>
              </Link>
            </div>

            {/* Showroom Location & Hours */}
            <div className="mt-6 space-y-2 border-t border-ocean-900/15 pt-5 text-xs text-ink-muted">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-ocean-800" />
                <span>{STORE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-ocean-800" />
                <span>{STORE_INFO.hoursFull}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-[8vh] border-t border-ocean-900/15 pt-[6vh]">
            <h2 className="fluid-section-title font-serif font-medium text-ocean-950">
              More in {product.categoryLabel}
            </h2>
            <div className="mt-[3.5vh] grid grid-cols-1 gap-[3.5vw] sm:grid-cols-2 sm:gap-[2.2vw] lg:grid-cols-4 lg:gap-[1.5vw]">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} theme="light" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
