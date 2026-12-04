import Hero from "@/components/Hero";
import PopularProducts from "@/components/PopularProducts";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2D2E25]">
      <Hero />
      <PopularProducts />
    </main>
  );
}