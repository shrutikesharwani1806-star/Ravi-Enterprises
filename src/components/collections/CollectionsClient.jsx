"use client";

import Link from "next/link";
import { ArrowRight, Edit3, FolderPlus, Trash2 } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

export default function CollectionsClient() {
  const {
    collections,
    dresses,
    isAdmin,
    setActiveImageAction,
    removeCollection,
  } = useStore();

  return (
    <div className="glass-mist-band section-shell text-ocean-950">
      {/* Header */}
      <section className="glass-ocean-band section-shell py-[6vh] text-ice-50 sm:py-[8vh]">
        <div className="royal-container text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-glacier-200">
            Curated Showroom Divisions
          </p>
          <h1 className="fluid-section-title mt-2 font-serif font-normal text-white">
            Architectural &amp; Interior Collections
          </h1>
          <p className="fluid-subtitle mx-auto mt-4 max-w-2xl leading-relaxed text-ice-100/85">
            Every collection at Ravi Enterprises (New Kaanch Ghar) brings
            together Burhar&apos;s finest glass work, genuine plywood,
            laminates, modular kitchens, and architectural hardware since 1990.
          </p>
        </div>
      </section>

      {/* Collection Sections */}
      <div>
        {collections.length === 0 ? (
          <section className="royal-section-py text-center">
            <div className="royal-container">
              <p className="font-serif text-2xl text-ocean-950">
                No live collections available yet
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                Collections added by the admin in Owner Studio appear here immediately.
              </p>
              {isAdmin && (
                <Link
                  href="/owner"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-ocean-800"
                >
                  <FolderPlus className="h-4 w-4" />
                  <span>Add New Collection in Studio</span>
                </Link>
              )}
            </div>
          </section>
        ) : (
          collections.map((col, idx) => {
            const isDark = idx % 2 === 1;
            const colCats = Array.isArray(col.categories) ? col.categories : [];
            const items = dresses.filter(
              (p) => p.collectionId === col.id || colCats.includes(p.category)
            );

            return (
              <section
                key={col.id}
                className={`section-band royal-section-py ${
                  isDark
                    ? "glass-ocean-band text-ice-50"
                    : "glass-mist-band text-ocean-950"
                }`}
              >
                <div className="royal-container">
                  <div className="grid grid-cols-1 items-center gap-[4.5vh] lg:grid-cols-12 lg:gap-[3.5vw]">
                    <div className="lg:col-span-5">
                      <div
                        className={`overflow-hidden rounded-3xl p-1.5 ${
                          isDark ? "glass-surface-dark" : "glass-surface-light"
                        }`}
                      >
                        <EditorialImage
                          src={col.image}
                          slotId={col.id}
                          alt={col.title}
                          slotLabel={col.imageSlot}
                          motif={col.motif}
                          variant="dark"
                          imgPosition="object-center"
                          badgeText={col.eyebrow}
                          cardData={{
                            kind: "collection",
                            id: col.id,
                            title: col.title,
                            subtitle: col.eyebrow,
                            description: col.description,
                          }}
                          className="aspect-[3/4] max-h-[520px] w-full rounded-2xl"
                        />
                      </div>
                    </div>
                    <div className="lg:col-span-7">
                      <p
                        className={`text-xs font-semibold uppercase tracking-[0.25em] ${
                          isDark ? "text-glacier-200" : "text-ocean-700"
                        }`}
                      >
                        {col.eyebrow}
                      </p>
                      <h2
                        className={`fluid-section-title mt-2 font-serif font-medium ${
                          isDark ? "text-white" : "text-ocean-950"
                        }`}
                      >
                        {col.title}
                      </h2>
                      <p
                        className={`fluid-subtitle mt-4 max-w-xl leading-relaxed ${
                          isDark ? "text-ice-100/85" : "text-ink-muted"
                        }`}
                      >
                        {col.description}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/shop?category=${colCats[0] || "glass-work"}`}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                            isDark
                              ? "bg-white text-ocean-950 hover:bg-ice-100"
                              : "bg-ocean-950 text-white hover:bg-ocean-800"
                          }`}
                        >
                          <span>Explore {col.title}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        {isAdmin && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveImageAction({
                                  slotId: col.id,
                                  label: col.title,
                                  src: col.image || "",
                                  aspect: "3/4",
                                  cardData: {
                                    kind: "collection",
                                    id: col.id,
                                    title: col.title,
                                    subtitle: col.eyebrow,
                                    description: col.description,
                                  },
                                })
                              }
                              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                                isDark
                                  ? "border-white/35 text-glacier-200 hover:bg-white/10"
                                  : "border-ocean-900/30 text-ocean-950 hover:bg-white/70"
                              }`}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              <span>Edit / Cover</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => removeCollection(col.id)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/50 bg-red-950/60 px-4 py-2.5 text-xs font-semibold text-red-200 transition hover:bg-red-700 hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Delete Collection</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Preview Pieces */}
                  {items.length > 0 && (
                    <div className="mt-[5vh] grid grid-cols-1 gap-[3.5vw] sm:grid-cols-2 sm:gap-[2.2vw] lg:grid-cols-4 lg:gap-[1.5vw]">
                      {items.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          theme={isDark ? "dark" : "light"}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
