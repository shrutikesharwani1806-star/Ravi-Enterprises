import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import ClientAppShell from "@/components/ClientAppShell";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://ravienterprisesre.com");

const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ravi Enterprises | Glass, Plywood & Interiors in Burhar",
  description:
    "Ravi Enterprises (New Kaanch Ghar), Burhar offers quality glass work, Century & Greenply plywood, laminates, modular kitchens, hardware, glass railings and interior materials. Visit our showroom near NDC College, Hardi Road.",
  keywords: [
    "Ravi Enterprises Burhar",
    "New Kaanch Ghar Burhar",
    "Best glass work in Burhar",
    "Glass work Shahdol",
    "Glass and plywood Anuppur",
    "Best quality plywood Shahdol Anuppur",
    "Toughened glass Burhar Shahdol Anuppur",
    "Century Plywood Burhar",
    "Greenply Plywood Shahdol",
    "Fine Touch Laminate",
    "Virgo Laminate",
    "Charcoal Louvers PVC panels",
    "Sleek Modular Kitchen Anuppur",
    "Hettich Kitchen Shahdol Burhar",
    "SS Glass Railing",
    "Godrej Pearl Mortise Lock",
    "Elica Kutchina Chimney",
    "WPC Flush Doors Burhar",
    "Dhanpuri Amlai Kotma interior hardware",
  ],
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
    ? {
        verification: {
          other: {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION,
          },
        },
      }
    : {}),
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/generated/ravi-logo.jpg", type: "image/jpeg" },
    ],
    shortcut: "/logo.svg",
    apple: "/generated/ravi-logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Ravi Enterprises | Glass, Plywood & Interiors in Burhar",
    description:
      "Ravi Enterprises (New Kaanch Ghar), Burhar offers quality glass work, Century & Greenply plywood, laminates, modular kitchens, hardware, glass railings and interior materials. Visit our showroom near NDC College, Hardi Road.",
    url: `${siteUrl}/`,
    siteName: "Ravi Enterprises",
    images: [
      {
        url: "/generated/ravi-logo.jpg",
        width: 512,
        height: 512,
        alt: "Ravi Enterprises Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravi Enterprises | Glass, Plywood & Interiors in Burhar",
    description:
      "Ravi Enterprises (New Kaanch Ghar), Burhar offers quality glass work, Century & Greenply plywood, laminates, modular kitchens, hardware, glass railings and interior materials. Visit our showroom near NDC College, Hardi Road.",
    images: ["/generated/ravi-logo.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <link rel="preload" as="image" href="/shop outer.jpeg" />
        <link rel="preload" as="image" href="/logo.svg" />
        <LocalBusinessSchema />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-[100svh] w-full flex-col bg-ocean-900 text-ink-dark antialiased"
      >
        <StoreProvider>
          <ClientAppShell>{children}</ClientAppShell>
        </StoreProvider>
      </body>
    </html>
  );
}
