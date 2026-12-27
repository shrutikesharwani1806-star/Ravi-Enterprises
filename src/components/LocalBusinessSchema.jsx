export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
        "@id": "https://ravienterprisesre.com/#localbusiness",
        name: "Ravi Enterprises (New Kaanch Ghar)",
        alternateName: "New Kaanch Ghar Burhar",
        url: "https://ravienterprisesre.com/",
        logo: "https://ravienterprisesre.com/logo.svg",
        image: "https://ravienterprisesre.com/shop%20outer.jpeg",
        foundingDate: "1990",
        priceRange: "$$",
        description:
          "Serving Burhar, Shahdol, Anuppur, Dhanpuri, Amlai, Kotma & nearby areas since 1990 — architectural and toughened glass work, Century & Greenply plywood, laminates, Sleek & Hettich modular kitchens, Elica & Kutchina chimneys, handles, Pearl & Godrej mortise locks, bath accessories, railings, charcoal louvers, ACP sheets, and WPC & flush doors.",
        telephone: "+91-8251000026",
        email: "rvenjani143.rv@gmail.com",
        hasMap:
          "https://www.google.com/maps/search/?api=1&query=Ravi+Enterprises+New+Kaanch+Ghar+Hardi+Road+Burhar+Madhya+Pradesh",
        areaServed: [
          "Burhar",
          "Shahdol",
          "Anuppur",
          "Dhanpuri",
          "Amlai",
          "Kotma",
          "Bijuri",
        ],
        openingHours: "Sa-Th 10:00-20:30",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
            ],
            opens: "10:00",
            closes: "20:30",
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "New Kaanch Ghar, Near NDC College, Hardi Road, Ward No-3",
          addressLocality: "Burhar",
          addressRegion: "Madhya Pradesh",
          postalCode: "484110",
          addressCountry: "IN",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://ravienterprisesre.com/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What products and services does Ravi Enterprises offer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ravi Enterprises (New Kaanch Ghar), Burhar offers toughened and architectural glass work, Century & Greenply plywood, Fine Touch & Virgo laminates, charcoal louvers and PVC panels, Sleek & Hettich modular kitchens, Elica & Kutchina chimneys, door handles, Pearl & Godrej mortise locks, SS glass & aluminium railings, WPC & flush doors, bath accessories, ACP sheets, LED board lights, and Fevicol & Astral adhesives.",
            },
          },
          {
            "@type": "Question",
            name: "Where is Ravi Enterprises (New Kaanch Ghar) located and what are its showroom hours?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our showroom is located at New Kaanch Ghar, Near NDC College, Hardi Road, Ward No-3, Burhar, Madhya Pradesh 484110. We are open Saturday through Thursday from 10:00 AM to 8:30 PM (Friday closed), serving Burhar, Shahdol, Anuppur, Dhanpuri, Amlai, Kotma, and Bijuri.",
            },
          },
          {
            "@type": "Question",
            name: "How can I contact Ravi Enterprises?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can reach Ravi Enterprises by visiting https://ravienterprisesre.com/contact, calling +91 82510 00026, messaging on WhatsApp at +91 94249 84983, or emailing rvenjani143.rv@gmail.com.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
