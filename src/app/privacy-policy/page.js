import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "@/data/catalog";

export const metadata = {
  title: "Privacy Policy | Ravi Enterprises (New Kaanch Ghar)",
  description:
    "Privacy Policy for Ravi Enterprises (New Kaanch Ghar), Burhar — how we handle account details, catalog update emails, customer reviews, cookies, and inquiries.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const POLICY_SECTIONS = [
  {
    title: "1. Information We Collect",
    points: [
      "Account details: If you create an account on our website, we collect your name, email address, 10-digit mobile number, and an encrypted password hash.",
      "Catalog & rate updates: If you subscribe in the footer form, we store your email address to share new laminate catalogs, modular kitchen updates, and seasonal notices.",
      "Customer reviews: When you submit a showroom or project review, we collect your display name, city or locality, project category tag, star rating, and review text.",
      "Direct inquiries: When you call, email, or message us on WhatsApp for product rates, glass measurements, or material dispatch, we use the contact and project details you share to respond.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    points: [
      "To respond to pricing, stock availability, custom glass cutting, and modular kitchen inquiries.",
      "To publish genuine customer reviews on our showroom website.",
      "To send catalog or product updates if you subscribed with your email.",
      "To authenticate registered user sessions and protect administrative tools.",
    ],
  },
  {
    title: "3. Cookies & Session Data",
    points: [
      "Our website uses an HTTP-only session cookie (lss_session) strictly to keep signed-in users authenticated and maintain security.",
      "We do not sell personal information or run third-party behavioral advertising trackers.",
    ],
  },
  {
    title: "4. Third-Party Services",
    points: [
      "Database & media infrastructure: Submitted account, review, and catalog records are stored securely via MongoDB Atlas, and uploaded product media may be hosted on Cloudinary.",
      "External interactions: Clicking Google Maps directions, Google Fonts, or WhatsApp chat links opens services governed by those providers' own privacy policies.",
    ],
  },
  {
    title: "5. Data Retention & Your Choices",
    points: [
      "You may request correction or deletion of your customer review, newsletter email, or registered account at any time.",
      `To exercise any privacy request, email us at ${STORE_INFO.email} or call ${STORE_INFO.phoneDisplay}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="glass-mist-band section-shell text-ocean-950">
      <section className="glass-ocean-band section-shell py-[6.5vh] text-ice-50 sm:py-[8vh]">
        <div className="royal-container text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-glacier-200">
            <ShieldCheck className="h-4 w-4" />
            <span>Legal &amp; Privacy</span>
          </p>
          <h1 className="fluid-section-title mt-2 font-serif font-normal text-white">
            Privacy Policy
          </h1>
          <p className="fluid-subtitle mx-auto mt-3 max-w-2xl text-ice-100/85">
            How {STORE_INFO.name} ({STORE_INFO.showroomAlias}), Burhar collects,
            uses, and safeguards visitor, customer, and inquiry information.
          </p>
          <p className="mt-3 text-xs text-glacier-200/90">
            Effective Date: December 27, 2026
          </p>
        </div>
      </section>

      <section className="royal-container royal-section-py max-w-4xl">
        <div className="glass-surface-light rounded-3xl p-6 sm:p-10">
          <p className="text-sm leading-relaxed text-ink-muted">
            This Privacy Policy explains how{" "}
            <strong className="text-ocean-950">
              {STORE_INFO.name} ({STORE_INFO.showroomAlias})
            </strong>{" "}
            handles information collected through{" "}
            <span className="font-medium text-ocean-950">
              https://ravienterprisesre.com
            </span>{" "}
            and related showroom inquiry channels.
          </p>

          <div className="mt-8 space-y-7">
            {POLICY_SECTIONS.map((section) => (
              <div
                key={section.title}
                className="border-t border-ocean-900/10 pt-6 first:border-t-0 first:pt-0"
              >
                <h2 className="font-serif text-2xl font-semibold text-ocean-950">
                  {section.title}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  {section.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ocean-700" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-ocean-900/15 bg-white/60 p-5 text-xs text-ink-muted sm:p-6">
            <h3 className="font-serif text-lg font-semibold text-ocean-950">
              Privacy &amp; Showroom Contact
            </h3>
            <div className="mt-3 space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ocean-800" />
                <span>{STORE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-ocean-800" />
                <a
                  href={`tel:+91${STORE_INFO.phone}`}
                  className="font-medium text-ocean-950 hover:text-ocean-700"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-ocean-800" />
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  className="font-medium text-ocean-950 hover:text-ocean-700"
                >
                  {STORE_INFO.email}
                </a>
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 border-t border-ocean-900/10 pt-3">
              <Link
                href="/terms-and-conditions"
                className="font-semibold text-ocean-900 underline underline-offset-4 hover:text-ocean-700"
              >
                Read Terms &amp; Conditions
              </Link>
              <Link
                href="/contact"
                className="font-semibold text-ocean-900 underline underline-offset-4 hover:text-ocean-700"
              >
                Visit Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
