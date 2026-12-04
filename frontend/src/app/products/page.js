"use client";

import AuthGuard from "@/components/AuthGuard";
import products from "@/data/products.json";
import ProductsCatalog from "@/components/ProductsCatalog";

export default function ProductsPage() {
  const safeProducts = Array.isArray(products) ? products : [];

  return (
    <AuthGuard>
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen">
        <div className="max-w-7xl mx-auto space-y-10">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#F4F1EC] px-3 py-1 rounded-full border border-[#484A36]/15 mb-3">
              Full Collection
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
              Sun &amp; Summer Essentials
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#54626F] max-w-2xl">
              Filter by category, search by brand or product name, or sort by
              price and rating.
            </p>
          </div>

          <ProductsCatalog products={safeProducts} />
        </div>
      </section>
    </AuthGuard>
  );
}