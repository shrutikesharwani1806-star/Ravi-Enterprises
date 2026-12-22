"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { useStore } from "@/context/StoreContext";

export default function StylingLooksGrid() {
  const { siteMedia } = useStore();

  return (
    <div className="grid grid-cols-1 gap-[3.5vw] md:grid-cols-3 md:gap-[2.2vw]">
      {siteMedia.stylingLooks.map((look) => (
        <div
          key={look.id}
          className="glass-surface-light overflow-hidden rounded-3xl p-4"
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
            className="aspect-[3/4] w-full rounded-2xl"
          />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-ocean-950">
            {look.title}
          </h2>
          <p className="text-xs font-semibold uppercase tracking-wider text-ocean-700">
            {look.subtitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {look.description}
          </p>
          <Link
            href={`/shop?category=${look.category}`}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-900 hover:text-ocean-700"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ))}
    </div>
  );
}
