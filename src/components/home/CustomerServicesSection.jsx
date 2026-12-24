"use client";

import {
  BadgeIndianRupee,
  Clock,
  Layers,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { CUSTOMER_SERVICES, STORE_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const SERVICE_ICONS = [
  Clock,
  BadgeIndianRupee,
  ShieldCheck,
  Sparkles,
  Layers,
];

export default function CustomerServicesSection() {
  const { siteMedia } = useStore();
  return (
    <section
      id="customer-services"
      className="glass-ocean-band section-band royal-section-py relative text-ice-50"
    >
      <div className="glass-dot-matrix pointer-events-none absolute inset-0 opacity-20" />
      <div id="best-services" className="royal-container relative">
        {/* Large Frosted Container inspired by reference Section 5 */}
        <div className="glass-surface glass-panel-no-blur rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-[4.5vh] lg:grid-cols-12 lg:gap-[3.5vw]">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-glacier-200">
                Best Services • Since 1990
              </p>
              <h2 className="fluid-section-title mt-2 font-serif font-normal text-white">
                Built on{" "}
                <span className="italic text-glacier-200">
                  On-Time Dispatch &amp; Genuine Quality
                </span>
              </h2>
              <p className="fluid-subtitle mt-4 max-w-xl leading-relaxed text-ice-100/85">
                At {STORE_INFO.name} ({STORE_INFO.showroomAlias}), we deliver the
                best product quality &amp; architectural work across{" "}
                <strong className="font-semibold text-white">
                  Burhar, Shahdol, Anuppur, Dhanpuri, Amlai &amp; nearby areas
                </strong>{" "}
                — with transparent rates and dependable site delivery.
              </p>

              {/* Service Region Pill */}
              <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-3.5 py-2 text-[11px] font-medium text-glacier-100 backdrop-blur-md">
                <span className="font-semibold uppercase tracking-wider text-white">
                  Serving Region:
                </span>
                <span>
                  Burhar • Shahdol • Anuppur • Dhanpuri • Amlai • Kotma &amp; Nearby Areas
                </span>
              </div>

              {/* Service Cards */}
              <div className="mt-[4vh] grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CUSTOMER_SERVICES.map((service, idx) => {
                  const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  const isLastOdd = idx === CUSTOMER_SERVICES.length - 1;
                  return (
                    <div
                      key={service.id}
                      className={`glass-surface-dark rounded-2xl p-5 transition hover:border-white/45 ${
                        isLastOdd ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-glacier-200">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-glacier-200">
                            {service.subtitle}
                          </p>
                          <h3 className="mt-1 font-serif text-xl font-medium text-white">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-ice-200/80">
                            {service.description}
                          </p>

                          {service.id === "srv-complete" && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              <a
                                href={`tel:+91${STORE_INFO.phone}`}
                                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-ocean-950 hover:bg-ice-100"
                              >
                                <Phone className="h-3 w-3" />
                                <span>Call: {STORE_INFO.phone}</span>
                              </a>
                              <a
                                href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
                                  "Namaste Ravi Enterprises, I would like a quote for interior & hardware materials."
                                )}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white hover:bg-white/20"
                              >
                                <MessageCircle className="h-3 w-3" />
                                <span>WhatsApp {STORE_INFO.whatsappShort}</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Real Showroom Photos */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
              <div className="glass-surface-dark overflow-hidden rounded-2xl p-2">
                <EditorialImage
                  src={siteMedia.showroomInterior1}
                  slotId="re-showroom-interior-1"
                  alt="Hardware & Handle Display Gallery inside Ravi Enterprises Burhar"
                  variant="dark"
                  aspect="4/3"
                  imgPosition="object-center"
                  badgeText="Showroom Hardware Gallery"
                  className="aspect-[4/5] max-h-[440px] w-full rounded-xl sm:aspect-[4/4]"
                />
              </div>
              <div className="glass-surface-dark overflow-hidden rounded-2xl p-2">
                <EditorialImage
                  src={siteMedia.showroomInterior2}
                  slotId="re-showroom-interior-2"
                  alt="Laminates, Handles & Consultation Counter at New Kaanch Ghar"
                  variant="dark"
                  aspect="4/3"
                  imgPosition="object-center"
                  badgeText="Laminates & Display Counter"
                  className="aspect-[4/5] max-h-[400px] w-full rounded-xl sm:aspect-[4/4]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
