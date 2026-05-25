import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import PromoSection from "@/components/sections/PromoSection";
import ProductsSection from "@/components/sections/ProductsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        {/* 1 — Hero: Shop Fresh. Live Better. */}
        <HeroSection />

        {/* 2 — Feature strip: Fast Delivery · Secure Payment · Quality · 24/7 */}
        <FeaturesSection />

        {/* 3 — Popular Categories */}
        <CategoriesSection />

        {/* 4 — Promotional Deals Banner */}
        <PromoSection />

        {/* 5 — Featured Products with filter tabs */}
        <ProductsSection />
      </main>

      <Footer />
    </>
  );
}
