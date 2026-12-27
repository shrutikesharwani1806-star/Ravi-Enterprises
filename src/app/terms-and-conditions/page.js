import Link from "next/link";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { STORE_INFO } from "@/data/catalog";

export const metadata = {
  title: "Terms & Conditions | Ravi Enterprises (New Kaanch Ghar)",
  description:
    "Terms and Conditions governing website use, product catalog specifications, quotes, custom glass and modular kitchen orders at Ravi Enterprises, Burhar.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const TERMS_SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    points: [
      `By accessing or using https://ravienterprisesre.com, you agree to these Terms & Conditions for ${STORE_INFO.name} (${STORE_INFO.showroomAlias}), located near NDC College, Hardi Road, Ward No-3, Burhar, Madhya Pradesh.`,
      "If you do not agree with any part of these terms, please refrain from using the website.",
    ],
  },
  {
    title: "2. Product Catalog, Pricing & Availability",
    points: [
      "Product listings, images, finishes, thicknesses, and specifications displayed on this website are provided as an architectural and interior catalog guide.",
      "Exact rates, sheet sizes, hardware finishes, custom glass cutting dimensions, and stock availability are confirmed at our Burhar showroom or via official quotation over phone or WhatsApp.",
      "Natural woodgrain, veneer, laminate shade, and display screen variations may differ slightly from physical showroom samples.",
    ],
  },
  {
    title: "3. Custom Orders, Measurements & Dispatch",
    points: [
      "Custom toughened glass, etched or frosted glass work, modular kitchen designs (Sleek by Asian Paints & Hettich), railings, and doors are processed based on mutually confirmed site measurements and approved quotations.",
      `Showroom assistance and material dispatch coordination operate during standard hours: ${STORE_INFO.hoursFull}.`,
    ],
  },
  {
    title: "4. Manufacturer Warranties",
    points: [
      "Branded products such as CenturyPly, Greenply, Fine Touch, Virgo, Sleek, Hettich, Elica, Kutchina, Godrej, Dorset, Fevicol, and Astral are covered by the respective manufacturer's terms and warranty conditions where applicable.",
    ],
  },
  {
    title: "5. User Accounts & Customer Reviews",
    points: [
      "Users who register on the website are responsible for maintaining the confidentiality of their login credentials.",
      "Customer reviews must reflect genuine experiences and must not contain unlawful, defamatory, or misleading content. Ravi Enterprises reserves the right to moderate or remove inappropriate submissions.",
    ],
  },
  {
    title: "6. Intellectual Property",
    points: [
      "All original showroom photographs, copy, and branding on this site belong to Ravi Enterprises (New Kaanch Ghar), while third-party brand names and trademarks remain the property of their respective owners.",
      "You may browse and share links for personal or project planning use, but unauthorized commercial scraping or republication of site content is prohibited.",
    ],
  },
  {
    title: "7. Limitation of Liability & Governing Law",
    points: [
      "While we strive to keep catalog details accurate and up to date, Ravi Enterprises is not liable for indirect damages arising from temporary website downtime or reliance on indicative catalog descriptions without showroom confirmation.",
      "These terms are governed by the laws of India, with disputes subject to the competent courts having jurisdiction over Burhar / Shahdol, Madhya Pradesh.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="glass-mist-band section-shell text-ocean-950">
      <section className="glass-ocean-band section-shell py-[6.5vh] text-ice-50 sm:py-[8vh]">
        <div className="royal-container text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-glacier-200">
            <FileText className="h-4 w-4" />
            <span>Terms of Use</span>
          </p>
          <h1 className="fluid-section-title mt-2 font-serif font-normal text-white">
            Terms &amp; Conditions
          </h1>
          <p className="fluid-subtitle mx-auto mt-3 max-w-2xl text-ice-100/85">
            Terms governing catalog browsing, showroom quotations, custom glass
            &amp; kitchen orders, and use of {STORE_INFO.name} (
            {STORE_INFO.showroomAlias}).
          </p>
          <p className="mt-3 text-xs text-glacier-200/90">
            Effective Date: December 27, 2026
          </p>
        </div>
      </section>

      <section className="royal-container royal-section-py max-w-4xl">
        <div className="glass-surface-light rounded-3xl p-6 sm:p-10">
          <div className="space-y-7">
            {TERMS_SECTIONS.map((section) => (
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
              Questions About Our Terms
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
                href="/privacy-policy"
                className="font-semibold text-ocean-900 underline underline-offset-4 hover:text-ocean-700"
              >
                Read Privacy Policy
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
