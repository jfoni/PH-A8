"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";

export default function MyProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login?redirect=/my-profile");
    }
  }, [isPending, session, router]);

  if (isPending || !session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] text-[#484A36]">
        Loading profile...
      </div>
    );
  }

  const { name, email, image } = session.user;
  const savedPicks = Array.isArray(products)
    ? products.filter((item) => item.popular).slice(0, 3)
    : [];

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <img
              src={image || "https://placehold.co/120x120/484A36/FAF8F5?text=User"}
              alt={name || "User"}
              className="w-20 h-20 rounded-full object-cover border-2 border-[#484A36]"
            />
            <div className="space-y-1">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#484A36]/15">
                Member Profile
              </span>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
                {name || "SunCart Member"}
              </h1>
              <p className="text-sm sm:text-base text-[#54626F]">{email}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/my-profile/update"
              className="inline-flex items-center justify-center bg-[#484A36] text-[#FAF8F5] text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#383a2a] transition-colors"
            >
              Update
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center bg-[#FAF8F5] text-[#2D2E25] border border-[#484A36]/20 text-sm font-medium px-5 py-2.5 rounded-xl hover:border-[#484A36]/45 transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#F4F1EC] border border-[#484A36]/15 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#484A36]">
              Routine Focus
            </p>
            <p className="text-2xl font-bold text-[#2D2E25] mt-2">
              Daily SPF 50+ &amp; Mist
            </p>
            <p className="text-sm text-[#54626F] mt-1.5">
              Lightweight protection and mid-day hydration for warm weather.
            </p>
          </div>

          <div className="rounded-2xl bg-[#F4F1EC] border border-[#484A36]/15 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#484A36]">
              Catalog Items
            </p>
            <p className="text-2xl font-bold text-[#2D2E25] mt-2">
              {products.length} Essentials
            </p>
            <p className="text-sm text-[#54626F] mt-1.5">
              Sunscreen gels, mists, eyewear, post-sun care, and accessories.
            </p>
          </div>

          <div className="rounded-2xl bg-[#F4F1EC] border border-[#484A36]/15 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#484A36]">
              Style Palette
            </p>
            <p className="text-2xl font-bold text-[#2D2E25] mt-2">
              Olive &amp; Almond
            </p>
            <p className="text-sm text-[#54626F] mt-1.5">
              Minimal, calm tones designed for effortless reading and browsing.
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[#2D2E25]">
              Featured Favorites
            </h2>
            <Link
              href="/products"
              className="text-sm font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedPicks.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}