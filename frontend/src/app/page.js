
"use client";

import Hero from "@/components/Hero";
import PopularProducts from "@/components/PopularProducts";
import SummerTips from "@/components/SummerTips";
import TopBrands from "@/components/TopBrands";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2D2E25]">
      <Hero />
      <PopularProducts />
      <SummerTips />
      <TopBrands />
    </main>
  );
}
