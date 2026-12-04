import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProductNotFound() {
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