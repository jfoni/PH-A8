import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#F4F1EC] px-3 py-1 rounded-full mb-3 border border-[#484A36]/15">
            Full Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
            All Sun &amp; Summer Products
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#54626F]">
            Explore our complete range of sunscreens, hydration care, and summer accessories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}