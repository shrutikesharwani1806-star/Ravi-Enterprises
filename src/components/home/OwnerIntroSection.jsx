"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Clock,
  Handshake,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  TrendingUp,
  Users,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { STORE_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function OwnerIntroSection() {
  const { siteMedia, slotTextOverrides } = useStore();
  const { owner } = STORE_INFO;
  const ownerCopy = slotTextOverrides?.["site-owner-copy"] || {};
  const heroCopy = slotTextOverrides?.["site-hero-copy"] || {};
  const baseRocky = owner.profiles?.[0] || {
    name: "Rocky (Rakesh)",
    role: "Co-Proprietor • Client Dealing & Consultation",
    mobile: "9424984983",
    summary:
      "Known for strong client dealing, honest guidance, and smooth end-to-end order coordination.",
  };
  const baseRavi = owner.profiles?.[1] || {
    name: "Raviendra (Ravi)",
    role: "Co-Proprietor • Marketing & Brand Curation",
    mobile: "8251000026",
    summary:
      "Known for sharp marketing skills, brand partnerships, and modern architectural curation.",
  };
  const rockyProfile = {
    ...baseRocky,
    mobile: ownerCopy.rockyMobile || baseRocky.mobile,
    summary: ownerCopy.rockySummary || baseRocky.summary,
  };
  const raviProfile = {
    ...baseRavi,
    mobile: ownerCopy.raviMobile || baseRavi.mobile,
    summary: ownerCopy.raviSummary || baseRavi.summary,
  };
  const activeQuote = ownerCopy.quote || owner.quote;
  const activeTogether = ownerCopy.togetherSummary || owner.togetherSummary;
  const activeHours = heroCopy.hours || `${STORE_INFO.hours} (${STORE_INFO.closedDay})`;
  const activeAddress = heroCopy.addressFull || STORE_INFO.address;
  const activeEmail = ownerCopy.email || STORE_INFO.email;

  return (
    <section
      id="owner-intro"
      className="glass-ocean-band section-band royal-section-py relative border-t border-white/15 text-ice-50"
    >
      <div className="glass-dot-matrix pointer-events-none absolute inset-0 opacity-20" />

      <div className="royal-container relative">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-glacier-200">
            Showroom Leadership &amp; Legacy • Since {STORE_INFO.openedDate}
          </p>
          <h2 className="fluid-section-title mt-2 font-serif font-normal text-white">
            Meet Our Proprietors
          </h2>
          <p className="mt-1.5 text-sm font-medium text-glacier-200">
            {rockyProfile.name} &amp; {raviProfile.name} — {STORE_INFO.experience}
          </p>
        </div>

        {/* 1 Owner Left (Rocky) | Center Bio & Details | 1 Owner Right (Raviendra) */}
        <div className="mt-10 grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-12 lg:gap-7">
          {/* LEFT: 1st Owner Portrait — Rocky (Rakesh) */}
          <div className="col-span-1 lg:col-span-3 lg:order-1">
            <div className="glass-surface overflow-hidden rounded-3xl p-2 sm:p-2.5">
              <EditorialImage
                src={siteMedia.ownerSecondary || rockyProfile.image}
                slotId="re-owner-rocky"
                alt="Rocky (Rakesh) — Co-Proprietor, Ravi Enterprises"
                slotLabel="Owner • Rocky (Rakesh)"
                motif="owner"
                variant="dark"
                imgPosition="object-top"
                className="aspect-[3/4] w-full rounded-2xl"
              />
              <div className="px-1.5 pb-1.5 pt-2.5 text-center sm:px-2 sm:pb-2 sm:pt-3">
                <p className="font-serif text-base font-semibold text-white sm:text-lg">
                  {rockyProfile.name}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-glacier-200 sm:text-[11px]">
                  Client Dealing &amp; Showroom Care
                </p>
                <a
                  href={`tel:+91${rockyProfile.mobile}`}
                  className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-full border border-white/25 bg-white/10 px-2 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white hover:text-ocean-950 sm:mt-2.5 sm:gap-1.5 sm:px-3 sm:text-xs"
                >
                  <Phone className="h-3 w-3 shrink-0" />
                  <span>{rockyProfile.mobile}</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: 2nd Owner Portrait — Raviendra (Ravi) */}
          <div className="col-span-1 lg:col-span-3 lg:order-3">
            <div className="glass-surface overflow-hidden rounded-3xl p-2 sm:p-2.5">
              <EditorialImage
                src={siteMedia.owner || raviProfile.image}
                slotId="re-owner-ravi"
                alt="Raviendra (Ravi) — Co-Proprietor, Ravi Enterprises"
                slotLabel="Owner • Raviendra (Ravi)"
                motif="owner"
                variant="dark"
                imgPosition="object-top"
                className="aspect-[3/4] w-full rounded-2xl"
              />
              <div className="px-1.5 pb-1.5 pt-2.5 text-center sm:px-2 sm:pb-2 sm:pt-3">
                <p className="font-serif text-base font-semibold text-white sm:text-lg">
                  {raviProfile.name}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-glacier-200 sm:text-[11px]">
                  Marketing &amp; Brand Curation
                </p>
                <a
                  href={`tel:+91${raviProfile.mobile}`}
                  className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-full border border-white/25 bg-white/10 px-2 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white hover:text-ocean-950 sm:mt-2.5 sm:gap-1.5 sm:px-3 sm:text-xs"
                >
                  <Phone className="h-3 w-3 shrink-0" />
                  <span>{raviProfile.mobile}</span>
                </a>
              </div>
            </div>
          </div>

          {/* CENTER: Both Owners Details, Strengths, Combined Story & Showroom Actions */}
          <div className="col-span-2 lg:col-span-6 lg:order-2">
            {/* Quote */}
            <blockquote className="glass-surface-dark rounded-2xl p-5">
              <Quote className="mb-2 h-4 w-4 text-glacier-200" />
              <p className="font-serif text-lg italic leading-relaxed text-white">
                &ldquo;{activeQuote}&rdquo;
              </p>
            </blockquote>

            {/* Individual Profiles: First Rocky (Rakesh), Then Raviendra (Ravi) */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* 1st Mentioned: Rocky (Rakesh) */}
              <div className="glass-surface-dark rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-glacier-200">
                    <Handshake className="h-4 w-4" />
                  </span>
                  <a
                    href={`tel:+91${rockyProfile.mobile}`}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-ice-50 hover:bg-white hover:text-ocean-950"
                  >
                    Mob: {rockyProfile.mobile}
                  </a>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-white">
                  {rockyProfile.name}
                </h3>
                <p className="text-[11px] font-medium uppercase tracking-wider text-glacier-200">
                  Client Dealing Specialist
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ice-100/85">
                  {rockyProfile.summary}
                </p>
              </div>

              {/* 2nd Mentioned: Raviendra (Ravi) */}
              <div className="glass-surface-dark rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-glacier-200">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                  <a
                    href={`tel:+91${raviProfile.mobile}`}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-ice-50 hover:bg-white hover:text-ocean-950"
                  >
                    Mob: {raviProfile.mobile}
                  </a>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-white">
                  {raviProfile.name}
                </h3>
                <p className="text-[11px] font-medium uppercase tracking-wider text-glacier-200">
                  Marketing &amp; Brand Lead
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ice-100/85">
                  {raviProfile.summary}
                </p>
              </div>
            </div>

            {/* About Both of Them Together */}
            <div className="glass-surface-dark mt-4 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-glacier-200">
                <Users className="h-4 w-4" />
                <span>Together Leading Ravi Enterprises</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ice-100/90 sm:text-sm">
                {activeTogether}
              </p>
            </div>

            {/* Compact Showroom Details */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              <div className="glass-surface-dark flex items-center gap-2.5 rounded-xl px-3.5 py-2.5">
                <Clock className="h-4 w-4 shrink-0 text-glacier-200" />
                <span>{activeHours}</span>
              </div>
              <div className="glass-surface-dark flex items-center gap-2.5 rounded-xl px-3.5 py-2.5">
                <Award className="h-4 w-4 shrink-0 text-glacier-200" />
                <a
                  href={`mailto:${activeEmail}`}
                  className="truncate hover:text-glacier-200"
                >
                  {activeEmail}
                </a>
              </div>
              <div className="glass-surface-dark flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 sm:col-span-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-glacier-200" />
                <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                  <span>{activeAddress}</span>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-glacier-200 underline underline-offset-4 hover:text-white"
                  >
                    Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <a
                href={`https://wa.me/${rockyProfile.whatsapp || STORE_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-ocean-950 transition hover:bg-ice-100"
              >
                <MessageCircle className="h-4 w-4 text-ocean-800" />
                <span>WhatsApp Rocky ({rockyProfile.mobile})</span>
              </a>
              <a
                href={`tel:+91${raviProfile.mobile}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5 text-glacier-200" />
                <span>Call Raviendra ({raviProfile.mobile})</span>
              </a>
              <Link
                href="/our-story"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-medium text-glacier-100 transition hover:bg-white/10"
              >
                <span>Showroom Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
