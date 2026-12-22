export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "Ravi Enterprises (New Kaanch Ghar)",
    alternateName: "New Kaanch Ghar Burhar",
    url: "https://www.ravienterprisesre.com/",
    logo: "https://www.ravienterprisesre.com/logo.svg",
    image: "https://www.ravienterprisesre.com/opt/shop-outside.webp",
    foundingDate: "1990",
    priceRange: "$$",
    description:
      "Serving Burhar, Shahdol, Anuppur, Dhanpuri, Amlai & surrounding areas since 1990 — best quality glass work, Century & Greenply plywood, laminates, Sleek & Hettich modular kitchens, Elica & Kutchina chimneys, handles, Pearl & Godrej mortise locks, bath accessories, railings, charcoal louvers, ACP sheets, and doors.",
    telephone: "+91-8251000026",
    email: "rvenjani143.rv@gmail.com",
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
      streetAddress: "New Kaanch Ghar, Near NDC College, Hardi Road, Ward No-3",
      addressLocality: "Burhar",
      addressRegion: "Madhya Pradesh",
      postalCode: "484110",
      addressCountry: "IN",
    },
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
