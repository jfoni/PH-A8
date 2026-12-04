import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Star, ShieldCheck, Sparkles } from "lucide-react";
import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";

async function ProductDetailsContent({ params }) {
  const { id } = await params;
  const numericId = Number(id);

  const product = Array.isArray(products)
    ? products.find((item) => item.id === numericId || String(item.id) === String(id))
    : null;

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.id !== product.id &&
        (item.category === product.category || item.brand === product.brand)
    )
    .slice(0, 4);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : products.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-6 sm:p-10">
        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#e2eaeb]/40 border border-[#484A36]/10">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-4 left-4 text-xs font-medium uppercase tracking-wider bg-[#FAF8F5]/95 text-[#484A36] px-3 py-1 rounded-full border border-[#484A36]/15">
            {product.category}
          </span>
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4 text-sm mb-3">
              <span className="font-semibold text-[#484A36] uppercase tracking-wider">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#2D2E25] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#484A36]/15">
                <Star className="w-4 h-4 fill-[#484A36] text-[#484A36]" />
                {product.rating} Rating
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
              {product.name}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#54626F] leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="pt-4 border-t border-[#484A36]/10">
            <span className="text-xs uppercase tracking-wider text-[#54626F] block">
              Price
            </span>
            <span className="text-3xl font-bold text-[#2D2E25]">
              ${product.price}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#484A36]/15 p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#484A36] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold text-[#2D2E25]">
                  Curated Sun Care
                </h2>
                <p className="text-xs text-[#54626F] mt-0.5">
                  Selected for comfortable warm-weather wear and daily routines.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#484A36]/15 p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#484A36] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold text-[#2D2E25]">
                  Olive &amp; Almond Catalog
                </h2>
                <p className="text-xs text-[#54626F] mt-0.5">
                  Part of the SunCart collection with clear product details.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/products"
              className="inline-flex items-center justify-center bg-[#484A36] text-[#FAF8F5] text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#383a2a] transition-colors"
            >
              Continue Browsing
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-[#FAF8F5] text-[#2D2E25] border border-[#484A36]/20 text-sm font-medium px-6 py-3 rounded-xl hover:border-[#484A36]/45 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight text-[#2D2E25] mb-6">
          More From SunCart
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fallbackRelated.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductDetailsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto animate-pulse">
      <div className="h-5 w-40 bg-[#F4F1EC] rounded-lg mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-6 sm:p-10">
        <div className="aspect-[4/3] w-full rounded-2xl bg-[#e2eaeb]/60" />
        <div className="space-y-4">
          <div className="h-4 w-28 bg-[#FAF8F5] rounded" />
          <div className="h-9 w-3/4 bg-[#FAF8F5] rounded" />
          <div className="h-20 w-full bg-[#FAF8F5] rounded" />
          <div className="h-10 w-24 bg-[#FAF8F5] rounded" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailsPage({ params }) {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductDetailsContent params={params} />
      </Suspense>
    </section>
  );
}