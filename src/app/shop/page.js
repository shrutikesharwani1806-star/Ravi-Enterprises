import { Suspense } from "react";
import ShopClient from "@/components/shop/ShopClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Products & Services Catalog | Ravi Enterprises (New Kaanch Ghar)",
  description:
    "Browse all 18+ architectural, glass, plywood, laminate, modular kitchen, handle, mortise lock, railing, louver, door, and bath accessory lines in Burhar.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="glass-mist-band min-h-screen p-12 text-center font-serif text-xl text-ocean-950">
          Loading Ravi Enterprises catalog...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
