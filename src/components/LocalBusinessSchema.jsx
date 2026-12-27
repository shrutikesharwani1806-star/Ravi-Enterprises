export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HardwareStore",
        name: "Ravi Enterprises",
        url: "https://ravienterprisesre.com/",
        logo: "https://ravienterprisesre.com/logo.svg",
        image: "https://ravienterprisesre.com/shop%20outer.jpeg",
        telephone: "+91-9724713689",
        email: "rvenjani143.rv@gmail.com",
        foundingDate: "1990",
        priceRange: "$$",
        openingHours: "Mo-Su 10:00-20:30",
        description:
          "Ravi Enterprises in Burhar, Shahdol (since 1990) is a one-stop hardware and home interior store offering CenturyPly, Greenply, JMJ & Black Cobra plywood, WPC & flush doors, glass work, SS glass railings, Hettich & Sleek kitchens, Elica & Kutchina chimneys, laminates, charcoal louvers, ACP sheets, uPVC windows, mortise locks, door & cabinet handles, Fevicol, and bath accessories.",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Near NDC College, Near College Tiraha, Khairaha Road, Burhar",
          addressLocality: "Shahdol",
          addressRegion: "Madhya Pradesh",
          postalCode: "484110",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Burhar" },
          { "@type": "City", name: "Dhanpuri" },
          { "@type": "City", name: "Shahdol" },
        ],
        sameAs: [
          "https://www.justdial.com/Shahdol/Ravi-Enterprises-Near-College-Tiraha-Burhar/9999P7652-7652-190823124848-F7Z8_BZDET",
        ],
        brand: [
          { "@type": "Brand", name: "CenturyPly" },
          { "@type": "Brand", name: "Greenply" },
          { "@type": "Brand", name: "JMJ Plywood" },
          { "@type": "Brand", name: "Black Cobra Plywood" },
          { "@type": "Brand", name: "Fevicol" },
          { "@type": "Brand", name: "Hettich" },
          { "@type": "Brand", name: "Sleek" },
          { "@type": "Brand", name: "Elica" },
          { "@type": "Brand", name: "Kutchina" },
          { "@type": "Brand", name: "Dorset" },
          { "@type": "Brand", name: "Dimex" },
          { "@type": "Brand", name: "Godrej" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Hardware, Plywood, Doors, Glass & Modular Kitchen Products",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "WPC Doors and Flush Doors",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "CenturyPly, Greenply, JMJ & Black Cobra Plywood",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Decorative Glass, Toughened Glass Work & SS Glass Railings",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Hettich & Sleek Modular Kitchen Fittings",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Elica & Kutchina Chimneys",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Laminates, ACP Sheets, Louvers Panels & Charcoal Louvers",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Door Handles, Cabinet Handles & Mortise Locks",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Fevicol Adhesives, Indoor uPVC Windows & Bath Accessories",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which plywood brands are available at Ravi Enterprises in Burhar, Shahdol?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ravi Enterprises stocks CenturyPly, Greenply, JMJ Plywood, and Black Cobra Plywood along with laminates, Fevicol adhesives, charcoal louvers, and ACP sheets.",
            },
          },
          {
            "@type": "Question",
            name: "Where can I buy Elica or Kutchina chimneys and Hettich or Sleek kitchen fittings in Shahdol?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can buy Elica and Kutchina kitchen chimneys as well as Hettich and Sleek modular kitchen fittings at Ravi Enterprises near College Tiraha, Khairaha Road, Burhar, Shahdol.",
            },
          },
          {
            "@type": "Question",
            name: "Does Ravi Enterprises offer WPC doors, flush doors, glass work, and SS glass railings?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Ravi Enterprises supplies WPC doors, flush doors, indoor uPVC windows, all types of decorative and toughened glass work, SS glass railings, mortise locks, door and cabinet handles, and bath accessories.",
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
