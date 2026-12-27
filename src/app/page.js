import HeroSection from "@/components/home/HeroSection";
import HeritageEditSection from "@/components/home/HeritageEditSection";
import TopSellersSection from "@/components/home/TopSellersSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import StylingGuideSection from "@/components/home/StylingGuideSection";
import ModularKitchenOverviewSection from "@/components/home/ModularKitchenOverviewSection";
import CraftsmanshipSection from "@/components/home/CraftsmanshipSection";
import CustomerServicesSection from "@/components/home/CustomerServicesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import OwnerIntroSection from "@/components/home/OwnerIntroSection";

export const metadata = {
  description:
    "Shop WPC doors, flush doors, WPC door frames, toughened glass work, modular kitchen fittings, and cabinet handles at Ravi Enterprises near College Tiraha, Burhar, Shahdol.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HeritageEditSection />
      <TopSellersSection />
      <CategoriesSection />
      <StylingGuideSection />
      <ModularKitchenOverviewSection />
      <CraftsmanshipSection />
      <CustomerServicesSection />
      <TestimonialsSection />
      <OwnerIntroSection />
    </>
  );
}
