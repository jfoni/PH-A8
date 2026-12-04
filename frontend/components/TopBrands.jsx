import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const topBrands = [
  {
    id: 1,
    name: "SolisLab",
    specialty: "Broad-Spectrum UV Gels & Sticks",
    origin: "Daily SPF Focus",
    itemsCount: "2+ Essentials",
    accent: "SPF 50+ Innovation",
  },
  {
    id: 2,
    name: "CalmMist",
    specialty: "Soothing Mists & Cooling Care",
    origin: "Hydration & Relief",
    itemsCount: "3+ Essentials",
    accent: "Calming Botanicals",
  },
  {
    id: 3,
    name: "PureGlow",
    specialty: "Mineral Tone-Up & Niacinamide SPF",
    origin: "Weightless Finish",
    itemsCount: "2+ Essentials",
    accent: "Zero Heavy Cast",
  },
  {
    id: 4,
    name: "AuraDew",
    specialty: "Barrier Lotions & SPF Lip Care",
    origin: "Moisture Lock",
    itemsCount: "2+ Essentials",
    accent: "Ceramide & Shea",
  },
  {
    id: 5,
    name: "RayShade",
    specialty: "UV400 Polarized Sunglasses",
    origin: "Eye Protection",
    itemsCount: "1+ Essential",
    accent: "Glare-Free Lenses",
  },
  {
    id: 6,
    name: "BreezeWeave",
    specialty: "Linen Hats & UV Beach Totes",
    origin: "Outdoor Gear",
    itemsCount: "2+ Essentials",
    accent: "Airy Summer Weave",
  },
];

export default function TopBrands() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#F4F1EC] px-3 py-1 rounded-full mb-3 border border-[#484A36]/15">
              Trusted Labels
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
              Top Sun &amp; Summer Brands
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#54626F] max-w-2xl">
              Curated skincare, eyewear, and summer gear makers featured across our catalog.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors w-fit"
          >
            Browse Catalog
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topBrands.map((brand) => (
            <Link
              key={brand.id}
              href="/products"
              className="group rounded-2xl bg-[#F4F1EC] border border-[#484A36]/15 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#484A36]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-[#484A36] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#484A36]/15">
                    {brand.accent}
                  </span>
                  <span className="text-xs font-medium text-[#54626F]">
                    {brand.itemsCount}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-[#2D2E25] group-hover:text-[#484A36] transition-colors">
                  {brand.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#54626F] leading-relaxed">
                  {brand.specialty}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-[#484A36]/10 flex items-center justify-between text-xs font-medium text-[#484A36]">
                <span>{brand.origin}</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Explore
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}