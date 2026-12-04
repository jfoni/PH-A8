import { Sun, Droplets, Glasses, ShieldCheck } from "lucide-react";

const summerTips = [
  {
    id: 1,
    step: "01",
    title: "Reapply Broad-Spectrum SPF Every 2 Hours",
    description:
      "Sweat, humidity, and outdoor exposure break down sunscreen layers. Reapply generously every two hours—or right after swimming or heavy sweating.",
    badge: "Daily Shield",
    icon: ShieldCheck,
  },
  {
    id: 2,
    step: "02",
    title: "Pair SPF With Lightweight Hydration",
    description:
      "Hot weather dehydrates the skin quickly. Layer a cooling hydrating mist or gel lotion before sunscreen so your skin stays calm without feeling heavy.",
    badge: "Skin Comfort",
    icon: Droplets,
  },
  {
    id: 3,
    step: "03",
    title: "Protect Eyes & Seek Midday Shade",
    description:
      "Peak UV rays are strongest around late morning to mid-afternoon. Wear UV400 sunglasses and step into shade whenever possible during peak hours.",
    badge: "Peak Sun Care",
    icon: Glasses,
  },
  {
    id: 4,
    step: "04",
    title: "Soothe & Restore Skin After Sunset",
    description:
      "Rinse off sunscreen, salt, and sweat gently in the evening, then apply a calming aloe or barrier-recovery care product to replenish moisture overnight.",
    badge: "Evening Reset",
    icon: Sun,
  },
];

export default function SummerTips() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#F4F1EC] px-3 py-1 rounded-full mb-3 border border-[#484A36]/15">
              Sun Care Guide
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
              Simple Summer Care Tips
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#54626F] max-w-2xl">
              Practical habits to keep your skin protected, hydrated, and comfortable through bright, warm days.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {summerTips.map((tip) => {
            const IconComponent = tip.icon;
            return (
              <div
                key={tip.id}
                className="group rounded-2xl bg-[#F4F1EC] border border-[#484A36]/15 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#484A36]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#484A36] text-[#FAF8F5] flex items-center justify-center">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold tracking-wider text-[#484A36] bg-[#FAF8F5] px-2.5 py-1 rounded-full border border-[#484A36]/15">
                      {tip.step} · {tip.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[#2D2E25] leading-snug">
                    {tip.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#54626F] leading-relaxed">
                    {tip.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#484A36]/10 flex items-center justify-between text-xs text-[#484A36] font-medium">
                  <span>SunCart Routine</span>
                  <span>Tip #{tip.step}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}