import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";

const sampleProduct = {
  id: 1,
  name: "Velvet Matte SPF 50+ Sun Gel",
  brand: "SolisLab",
  category: "Sun Protection",
  price: 24,
  rating: 4.9,
  description: "Lightweight, non-greasy daily sun shield with a soft natural finish.",
  image: "/placeholder-product.png",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2D2E25]">
      <Hero />
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-sm mx-auto">
        <ProductCard product={sampleProduct} />
      </section>
    </main>
  );
}