"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  Sparkles,
  PackageCheck,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";

function ProductDetailsContent() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;
  const { data: session, isPending } = useSession();

  const numericId = Number(id);

  useEffect(() => {
    if (!isPending && !session?.user && id) {
      router.replace(
        `/login?redirect=${encodeURIComponent(`/products/${id}`)}`
      );
    }
  }, [isPending, session, router, id]);

  if (isPending || !session?.user) {
    return (
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full bg-[#F4F1EC] border border-[#484A36]/20 rounded-3xl p-8 text-center space-y-3">
          <span className="loading loading-spinner loading-md text-[#484A36]"></span>
          <p className="text-base font-medium text-[#54626F]">
            Checking session...
          </p>
        </div>
      </section>
    );
  }

  const product = Array.isArray(products)
    ? products.find(
        (item) => item.id === numericId || String(item.id) === String(id)
      )
    : null;

  if (!product) {
    return (
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full text-center bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#FAF8F5] px-3 py-1 rounded-full mb-4 border border-[#484A36]/15">
            404
          </span>

          <h1 className="text-2xl font-semibold text-[#2D2E25]">
            Product Not Found
          </h1>

          <p className="mt-2 text-sm text-[#54626F]">
            The item you are looking for does not exist or may have been removed.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 bg-[#484A36] text-[#FAF8F5] text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#383a2a] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </Link>
        </div>
      </section>
    );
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
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen">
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

            <div className="pt-4 border-t border-[#484A36]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#54626F] block">
                  Price
                </span>

                <span className="text-3xl font-bold text-[#2D2E25]">
                  ${product.price}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2 rounded-xl text-sm font-medium text-[#2D2E25]">
                <PackageCheck className="w-4 h-4 text-[#484A36]" />
                <span>In Stock: {product.stock ?? 10} available</span>
              </div>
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
    </section>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen flex items-center justify-center">
          <div className="max-w-md w-full bg-[#F4F1EC] border border-[#484A36]/20 rounded-3xl p-8 text-center space-y-3">
            <span className="loading loading-spinner loading-md text-[#484A36]"></span>
            <p className="text-base font-medium text-[#54626F]">
              Loading product...
            </p>
          </div>
        </section>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}