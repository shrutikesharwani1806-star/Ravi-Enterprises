"use client";

import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  User,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import ReviewsQrCard from "@/components/ReviewsQrCard";
import { STORE_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { siteMedia } = useStore();

  return (
    <div className="glass-mist-band section-shell text-ocean-950">
      <section className="glass-ocean-band section-shell py-[6.5vh] text-ice-50 sm:py-[8vh]">
        <div className="royal-container text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-glacier-200">
            Visit Showroom • {STORE_INFO.hoursFull}
          </p>
          <h1 className="fluid-section-title mt-2 font-serif font-normal text-white">
            {STORE_INFO.name} — {STORE_INFO.showroomAlias}
          </h1>
          <p className="fluid-subtitle mx-auto mt-3 max-w-2xl text-ice-100/85">
            Visit our showroom at {STORE_INFO.address} for architectural glass
            work, branded plywood, laminates, modular kitchens, handles, locks,
            railings, and complete home interior supplies.
          </p>
        </div>
      </section>

      <section className="royal-container royal-section-py w-full">
        <div className="grid grid-cols-1 gap-[4.5vh] lg:grid-cols-12 lg:gap-[3.5vw]">
          {/* Real Showroom Info & Photo */}
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-surface-light overflow-hidden rounded-3xl">
              <EditorialImage
                src={siteMedia.showroomWindow}
                slotId="re-showroom-front"
                alt="Ravi Enterprises New Kaanch Ghar Burhar Showroom"
                variant="dark"
                aspect="4/3"
                imgPosition="object-center"
                badgeText="Since 1990 • Burhar"
                className="h-[30vh] min-h-[220px] w-full"
              />
              <div className="p-6">
                <h2 className="font-serif text-2xl font-semibold text-ocean-950">
                  {STORE_INFO.name} ({STORE_INFO.showroomAlias})
                </h2>
                <p className="mt-1 text-xs uppercase tracking-widest text-ocean-700">
                  Showroom &amp; Contact Details
                </p>

                <div className="mt-4 space-y-3.5 text-sm text-ink-muted">
                  <p className="flex items-start gap-3">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-ocean-800" />
                    <span>
                      Proprietors: <strong>Rocky (Rakesh)</strong> (9424984983) &amp;{" "}
                      <strong>Raviendra (Ravi)</strong> (8251000026)
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ocean-800" />
                    <span>{STORE_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-ocean-800" />
                    <a
                      href={`tel:+91${STORE_INFO.phone}`}
                      className="font-semibold text-ocean-950 hover:text-ocean-700"
                    >
                      Phone: {STORE_INFO.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 shrink-0 text-ocean-800" />
                    <a
                      href={`https://wa.me/${STORE_INFO.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-ocean-950 hover:text-ocean-700"
                    >
                      WhatsApp: {STORE_INFO.whatsappShort}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-ocean-800" />
                    <a
                      href={`mailto:${STORE_INFO.email}`}
                      className="font-medium text-ocean-950 hover:text-ocean-700"
                    >
                      {STORE_INFO.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-ocean-800" />
                    <span>
                      {STORE_INFO.hours} ({STORE_INFO.closedDay})
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <PackageCheck className="h-5 w-5 shrink-0 text-ocean-800" />
                    <span>
                      Best Quality &amp; Dispatch • Serving Burhar, Shahdol, Anuppur &amp; Nearby Areas
                    </span>
                  </p>
                </div>

                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ocean-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-ocean-800"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-glacier-200" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="glass-surface-light flex h-full flex-col overflow-hidden rounded-3xl p-3 sm:p-4">
              <div className="flex flex-col justify-between gap-2 px-2 pb-3 pt-1 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ocean-700">
                    Google Map Location • Burhar, MP
                  </p>
                  <h2 className="font-serif text-2xl font-medium text-ocean-950">
                    New Kaanch Ghar, Near NDC College, Hardi Road, Ward No-3
                  </h2>
                </div>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ocean-950 px-4 py-2 text-xs font-semibold text-white hover:bg-ocean-800"
                >
                  <span>Open on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 text-glacier-200" />
                </a>
              </div>
              <iframe
                title="Ravi Enterprises New Kaanch Ghar Burhar Google Map"
                src={STORE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[380px] w-full flex-1 rounded-2xl border-0 lg:min-h-[480px]"
              />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <ReviewsQrCard compact />
        </div>
      </section>
    </div>
  );
}
