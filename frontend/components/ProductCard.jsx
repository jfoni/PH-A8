import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }) {
  const title = product.name || product.title || "Sun Care Essential";
  const brand = product.brand || "SunCart";
  const category = product.category || "Sun Protection";
  const price = product.price ?? 0;
  const rating = product.rating ?? 4.8;
  const image = product.image || product.thumbnail || "/placeholder-product.png";

  return (
    <div className="group rounded-2xl bg-[#F4F1EC] border border-[#484A36]/15 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#484A36]/40">
      <div>
        <div className="relative aspect-[4/3] w-full bg-[#e2eaeb]/40 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 text-[11px] font-medium uppercase tracking-wider bg-[#FAF8F5]/90 text-[#484A36] px-2.5 py-1 rounded-full border border-[#484A36]/15">
            {category}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs text-[#54626F] mb-1.5">
            <span className="font-medium text-[#484A36]">{brand}</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#2D2E25]">
              <Star className="w-3.5 h-3.5 fill-[#484A36] text-[#484A36]" />
              {rating}
            </span>
          </div>

          <h3 className="text-base font-semibold text-[#2D2E25] line-clamp-1">
            {title}
          </h3>

          {product.description && (
            <p className="mt-1.5 text-xs text-[#54626F] line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#484A36]/10">
        <div>
          <span className="text-xs text-[#54626F] block">Price</span>
          <span className="text-lg font-bold text-[#2D2E25]">${price}</span>
        </div>

        <Link
          href={`/products/${product.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#484A36] text-[#FAF8F5] px-3.5 py-2 rounded-xl hover:bg-[#383a2a] transition-colors"
        >
          View Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}