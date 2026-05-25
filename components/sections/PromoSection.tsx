import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";

export default function PromoSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* ── Big promo card ──────────────────────────── */}
          <div className="relative overflow-hidden rounded-3xl bg-brand-green p-8 sm:p-10 flex flex-col justify-between min-h-[260px]">
            {/* Background decoration */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
              <div
                aria-hidden="true"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[140px]"
              >
                🥑
              </div>
            </div>

            <div className="relative z-10">
              <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
                🔥 Limited Time Offer
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                Get 25% Off
                <br />
                <span className="text-green-200">Fresh Vegetables</span>
              </h3>
              <p className="text-green-100 text-sm mt-3 max-w-xs">
                Stock up on farm-fresh greens, delivered straight to your door.
              </p>
            </div>

            <div className="relative z-10 mt-6 flex items-center gap-4">
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 bg-white text-brand-green font-bold px-6 py-3 rounded-xl text-sm hover:bg-green-50 transition-colors"
              >
                Shop the Deal
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="flex items-center gap-1.5 text-green-100 text-xs">
                <Clock className="w-3.5 h-3.5" />
                Ends in 2 days
              </div>
            </div>
          </div>

          {/* ── Two small cards ─────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Card 1 */}
            <div className="relative overflow-hidden rounded-3xl bg-amber-50 border border-amber-100 p-7 flex items-center gap-5">
              <div className="relative w-24 h-24 shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop&q=80"
                  alt="Dairy products"
                  fill
                  className="object-cover rounded-2xl"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-amber-600 uppercase tracking-widest mb-1">
                  New Arrivals
                </p>
                <h4 className="text-lg font-bold text-brand-text leading-tight">
                  Premium Dairy
                  <br />
                  Collection
                </h4>
                <Link
                  href="/categories/dairy-eggs"
                  className="inline-flex items-center gap-1 text-amber-600 font-semibold text-sm mt-3 hover:gap-2 transition-all"
                >
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <span className="absolute top-4 right-4 bg-amber-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                New
              </span>
            </div>

            {/* Card 2 */}
            <div className="relative overflow-hidden rounded-3xl bg-pink-50 border border-pink-100 p-7 flex items-center gap-5">
              <div className="relative w-24 h-24 shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200&h=200&fit=crop&q=80"
                  alt="Meat and seafood"
                  fill
                  className="object-cover rounded-2xl"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-pink-600 uppercase tracking-widest mb-1">
                  Weekend Special
                </p>
                <h4 className="text-lg font-bold text-brand-text leading-tight">
                  Meat & Seafood
                  <br />
                  Buy 2 Get 1 Free
                </h4>
                <Link
                  href="/categories/meat-seafood"
                  className="inline-flex items-center gap-1 text-pink-600 font-semibold text-sm mt-3 hover:gap-2 transition-all"
                >
                  Shop now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <span className="absolute top-4 right-4 bg-pink-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                2+1
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
