"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function ProductsCatalog({ products = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(products.map((item) => item.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesQuery =
        !query ||
        item.name?.toLowerCase().includes(query) ||
        item.brand?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    if (sortBy === "rating-desc") {
      return [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleReset = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div className="space-y-8">
      <div className="bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label
              htmlFor="product-search"
              className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
            >
              Search Products
            </label>
            <input
              id="product-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, brand, or sun care need..."
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
            />
          </div>

          <div>
            <label
              htmlFor="product-sort"
              className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
            >
              Sort By
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] focus:outline-none focus:border-[#484A36]"
            >
              <option value="featured">Default Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#484A36]/10">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`text-xs font-medium px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#484A36] text-[#FAF8F5] border-[#484A36]"
                      : "bg-[#FAF8F5] text-[#2D2E25] border-[#484A36]/20 hover:border-[#484A36]/45"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#54626F]">
            Showing {filteredProducts.length} of {products.length} items
          </p>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-[#F4F1EC] border border-[#484A36]/15 p-10 text-center space-y-4">
          <h2 className="text-xl font-semibold text-[#2D2E25]">
            No matching products found
          </h2>
          <p className="text-sm text-[#54626F] max-w-md mx-auto">
            Try another search term or switch back to all categories to view the
            full SunCart catalog.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center bg-[#484A36] text-[#FAF8F5] text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#383a2a] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}