import Link from "next/link";
import { ArrowRight } from "lucide-react";
import products from "@/data/products.json";
import ProductCard from "./ProductCard";

export default function PopularProducts() {
  const popularItems = Array.isArray(products)
    ? products.filter((item) => item.popular).slice(0, 6)
    : [];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#F4F1EC] px-3 py-1 rounded-full mb-3 border border-[#484A36]/15">
              Popular Picks
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
              Popular Sun &amp; Summer Essentials
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#54626F] max-w-xl">
              Top 6 customer favorites for daily UV protection and summer care.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors w-fit"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}