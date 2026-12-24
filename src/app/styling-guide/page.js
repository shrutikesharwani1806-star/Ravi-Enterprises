import Link from "next/link";
import StylingLooksGrid from "@/components/styling-guide/StylingLooksGrid";

export const metadata = {
  title: "Home Interior & Kitchen Guide | Ravi Enterprises (New Kaanch Ghar)",
  description:
    "Design tips for Sleek & Hettich modular kitchens, Century plywood, Fine Touch & Virgo laminates, Charcoal Louvers, railings, and architectural glass.",
};

const INTERIOR_NOTES = [
  {
    zone: "Modular Kitchens & Chimneys",
    palette: "Sleek by Asian Paints • Hettich Fittings • Elica & Kutchina",
    tip: "Pair BWP waterproof marine plywood with Hettich soft-close channels, Sleek acrylic shutters, and a filterless auto-clean Elica or Kutchina chimney for effortless everyday cooking.",
    category: "modular-kitchen",
  },
  {
    zone: "Living Room Feature Walls",
    palette: "Charcoal Louvers • PVC Plated Panels • LED Board Light",
    tip: "Combine vertical fluted Charcoal Louvers with warm recessed LED board lights and matching Virgo or Advance laminates for a modern hotel-grade living room wall.",
    category: "louvers-panels",
  },
  {
    zone: "Glass Partitions & Railings",
    palette: "12mm Toughened Glass • SS Glass & Aluminium System Railing",
    tip: "Use clear or fluted toughened glass partitions to bring natural daylight across rooms while keeping acoustic separation, paired with SS 304 or anodised aluminium railings.",
    category: "glass-work",
  },
  {
    zone: "Doors, Handles & Security",
    palette: "WPC & Flush Doors • Pearl & Godrej Mortise Locks • Dorset",
    tip: "Choose 100% waterproof WPC doors for bathrooms, laminated flush doors for bedrooms, and coordinate matte black or PVD rose gold handles with Pearl or Godrej mortise locks.",
    category: "handles-locks",
  },
];

export default function StylingGuidePage() {
  return (
    <div className="glass-mist-band section-shell text-ocean-950">
      <section className="glass-ocean-band section-shell py-[6.5vh] text-ice-50">
        <div className="royal-container text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-glacier-200">
            Ravi Enterprises • Interior Planning Guide
          </p>
          <h1 className="fluid-section-title mt-2 font-serif font-normal text-white">
            One Showroom,{" "}
            <span className="italic text-glacier-200">
              Complete Home Interiors
            </span>
          </h1>
          <p className="fluid-subtitle mx-auto mt-4 max-w-xl text-ice-100/85">
            Practical material combinations from our 35+ years of experience at
            New Kaanch Ghar, Hardi Road, Burhar.
          </p>
        </div>
      </section>

      <section className="royal-container royal-section-py w-full">
        <StylingLooksGrid />

        {/* Room by Room Material Cards */}
        <div className="mt-[6vh] grid grid-cols-1 gap-[3vw] md:grid-cols-2 md:gap-[2vw]">
          {INTERIOR_NOTES.map((note) => (
            <div
              key={note.zone}
              className="glass-surface-light rounded-2xl p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">
                {note.palette}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ocean-950">
                {note.zone}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {note.tip}
              </p>
              <Link
                href={`/shop?category=${note.category}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ocean-900 underline underline-offset-4 hover:text-ocean-700"
              >
                Browse {note.zone} →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
