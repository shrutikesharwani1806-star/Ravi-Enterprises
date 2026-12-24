import Link from "next/link";
import { ArrowRight, Award, Layers, MapPin } from "lucide-react";
import ShowroomGallery from "@/components/our-story/ShowroomGallery";
import OwnerIntroSection from "@/components/home/OwnerIntroSection";
import { STORE_INFO } from "@/data/catalog";

export const metadata = {
  title: "Our Legacy & Showroom | Ravi Enterprises (New Kaanch Ghar)",
  description:
    "35+ years since 1990 at New Kaanch Ghar, Near NDC College, Hardi Road, Ward No-3, Burhar. Best glass work, plywood, laminates, modular kitchens & hardware.",
};

export default function OurStoryPage() {
  return (
    <div className="glass-mist-band section-shell text-ocean-950">
      {/* Intro Hero */}
      <section className="glass-ocean-band section-shell py-[6.5vh] text-ice-50 sm:py-[8.5vh]">
        <div className="royal-container text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-glacier-200">
            Serving Since {STORE_INFO.openedDate} • {STORE_INFO.experience}
          </p>
          <h1 className="fluid-section-title mx-auto mt-3 max-w-4xl font-serif font-normal text-white">
            Inside{" "}
            <span className="italic text-glacier-200">
              Ravi Enterprises (New Kaanch Ghar)
            </span>
          </h1>
          <p className="fluid-subtitle mx-auto mt-5 max-w-2xl leading-relaxed text-ice-100/85">
            Established in {STORE_INFO.openedDate} at {STORE_INFO.address}, our
            showroom provides Burhar&apos;s finest glass work alongside 18+
            product lines in plywood, laminates, modular kitchens, handles,
            locks, railings, doors, and home interiors.
          </p>
        </div>
      </section>

      {/* Real Showroom Gallery */}
      <section id="showroom-gallery" className="royal-container royal-section-py w-full">
        <ShowroomGallery />

        {/* 3 Highlights */}
        <div className="mt-[6vh] grid grid-cols-1 gap-[3vw] md:grid-cols-3 md:gap-[2vw]">
          <div className="glass-surface-light rounded-2xl p-6">
            <Award className="h-5 w-5 text-ocean-800" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-ocean-950">
              Best Glass Work in Burhar
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              From toughened glass partitions and SS glass railings to etched
              decorative glass and LED mirrors — crafted with 35+ years of
              experience since 1990.
            </p>
          </div>
          <div className="glass-surface-light rounded-2xl p-6">
            <Layers className="h-5 w-5 text-ocean-800" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-ocean-950">
              Complete Interior Materials
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Century, Greenply, Black Cobra, JMJ, Red Teak &amp; Pearl
              plywood, Fine Touch, Fenoval, Virgo &amp; Advance laminates,
              louvers, doors, handles, locks &amp; modular kitchens.
            </p>
          </div>
          <div className="glass-surface-light rounded-2xl p-6">
            <MapPin className="h-5 w-5 text-ocean-800" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-ocean-950">
              Easy Hardi Road Location
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {STORE_INFO.address}. Open {STORE_INFO.hours} (
              {STORE_INFO.closedDay}).
            </p>
          </div>
        </div>

        <div className="mt-[5vh] text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-ocean-950 px-6 py-3 text-sm font-semibold text-white shadow-glass-light hover:bg-ocean-800"
          >
            <span>Explore All 18+ Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Proprietors Intro */}
      <OwnerIntroSection />
    </div>
  );
}
