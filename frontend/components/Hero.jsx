import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
      <div className="carousel w-full rounded-3xl overflow-hidden border border-[#DED7C8] bg-[#ECE7DC]">
        {/* Slide 1 */}
        <div
          id="slide1"
          className="carousel-item relative w-full bg-[#ECE7DC] text-[#2D2E25]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-7 sm:p-10 lg:p-14 w-full">
            <div className="lg:col-span-7 bg-[#FAF8F5]/90 border border-[#DED7C8] rounded-2xl p-6 sm:p-8 space-y-5 animate__animated animate__fadeInLeft">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#DCE2D2] text-[#484A36] text-xs font-semibold uppercase tracking-wider">
                Hot Deals • Summer Collection
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#2D2E25]">
                Summer Sale{" "}
                <span className="text-[#484A36] underline decoration-[#9EA48B] decoration-4">
                  50% OFF
                </span>{" "}
                on Warm-Weather Essentials
              </h1>
              <p className="text-[#5C5E4B] text-base sm:text-lg max-w-xl leading-relaxed">
                Curated UV400 eyewear, breathable organic linen outfits, reef-safe skincare, and coastal accessories.
              </p>
              <div className="pt-1">
                <Link
                  href="/products"
                  className="btn bg-[#484A36] hover:bg-[#3A3C2B] text-[#FAF8F5] border-none px-7 rounded-xl"
                >
                  Explore Products
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center animate__animated animate__fadeInRight">
              <div className="w-full bg-[#DCE2D2]/80 border border-[#C8D0BC] rounded-2xl p-3">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80"
                  alt="Summer Essentials"
                  className="rounded-xl h-64 sm:h-72 w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="absolute left-3 right-3 top-1/2 flex -translate-y-1/2 justify-between pointer-events-none">
            <a
              href="#slide2"
              className="btn btn-circle btn-sm bg-[#FAF8F5] hover:bg-[#DCE2D2] text-[#484A36] border border-[#D5CFC2] pointer-events-auto"
            >
              ❮
            </a>
            <a
              href="#slide2"
              className="btn btn-circle btn-sm bg-[#FAF8F5] hover:bg-[#DCE2D2] text-[#484A36] border border-[#D5CFC2] pointer-events-auto"
            >
              ❯
            </a>
          </div>
        </div>

        {/* Slide 2 */}
        <div
          id="slide2"
          className="carousel-item relative w-full bg-[#E3E7DC] text-[#2D2E25]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-7 sm:p-10 lg:p-14 w-full">
            <div className="lg:col-span-7 bg-[#FAF8F5]/90 border border-[#CFD6C4] rounded-2xl p-6 sm:p-8 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#484A36] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider">
                Hot Deals • New Arrivals
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#2D2E25]">
                Effortless Comfort for Sunny Days
              </h2>
              <p className="text-[#5C5E4B] text-base sm:text-lg max-w-xl leading-relaxed">
                Discover lightweight sun hats, insulated flasks, and dermatologically tested SPF protection.
              </p>
              <div className="pt-1">
                <Link
                  href="/products"
                  className="btn bg-[#484A36] hover:bg-[#3A3C2B] text-[#FAF8F5] border-none px-7 rounded-xl"
                >
                  Shop Collection
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full bg-[#F4F1EC] border border-[#DED7C8] rounded-2xl p-3">
                <img
                  src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&q=80"
                  alt="Summer Sunglasses"
                  className="rounded-xl h-64 sm:h-72 w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="absolute left-3 right-3 top-1/2 flex -translate-y-1/2 justify-between pointer-events-none">
            <a
              href="#slide1"
              className="btn btn-circle btn-sm bg-[#FAF8F5] hover:bg-[#DCE2D2] text-[#484A36] border border-[#D5CFC2] pointer-events-auto"
            >
              ❮
            </a>
            <a
              href="#slide1"
              className="btn btn-circle btn-sm bg-[#FAF8F5] hover:bg-[#DCE2D2] text-[#484A36] border border-[#D5CFC2] pointer-events-auto"
            >
              ❯
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}