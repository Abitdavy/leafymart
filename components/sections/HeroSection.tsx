import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Tag, Truck } from "lucide-react";
import { trustAvatars } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="bg-hero-gradient overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* ── Left: Copy ──────────────────────────────────── */}
          <div className="space-y-6 animate-fadeInUp">
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 bg-white border border-brand-greenBorder rounded-full px-4 py-1.5 shadow-sm">
              <span className="w-4 h-4 text-brand-green">🌿</span>
              <span className="text-brand-green text-xs font-bold uppercase tracking-widest">
                Fresh Picks, Fast Delivery
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-black text-brand-text leading-[1.05]">
              Shop <span className="text-gradient-green">Fresh.</span>
              <br />
              Live <span className="text-gradient-green">Better.</span>
            </h1>

            {/* Description */}
            <p className="text-brand-muted text-base sm:text-lg leading-relaxed max-w-md">
              Discover quality products, great prices, and fast delivery right
              to your doorstep.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/categories"
                className="btn-primary text-base px-8 py-3.5"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/deals" className="btn-outline text-base px-6 py-3.5">
                <Tag className="w-4 h-4" />
                Explore Deals
              </Link>
            </div>

            {/* Trust Row */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {trustAvatars.map((src, i) => (
                  <div
                    key={src}
                    className="w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-gray-100 shadow-sm"
                  >
                    <Image
                      src={src}
                      alt={`Happy customer ${i + 1}`}
                      width={36}
                      height={36}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-brand-muted">
                Trusted by{" "}
                <span className="font-bold text-brand-green">10,000+</span>{" "}
                happy customers
              </p>
            </div>
          </div>

          {/* ── Right: Hero Visual ───────────────────────────── */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Big soft circle background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[380px] h-[380px] lg:w-[460px] lg:h-[460px] rounded-full bg-brand-lightGreen/70" />
            </div>

            {/* Floating leaves decoration */}
            <div
              aria-hidden="true"
              className="absolute top-4 right-12 w-10 h-10 text-brand-green opacity-70 animate-float"
            >
              🍃
            </div>
            <div
              aria-hidden="true"
              className="absolute top-16 left-4 w-8 h-8 text-brand-greenMid opacity-60 animate-float"
              style={{ animationDelay: "1s" }}
            >
              🌿
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-8 right-4 w-7 h-7 opacity-60 animate-float"
              style={{ animationDelay: "2s" }}
            >
              🍀
            </div>

            {/* Main basket image */}
            <div
              className="relative z-10 animate-float"
              style={{ animationDelay: "0.5s" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=550&fit=crop&q=90"
                alt="Fresh grocery basket full of fruits and vegetables"
                width={520}
                height={480}
                priority
                className="w-full max-w-[420px] lg:max-w-[500px] object-cover rounded-3xl drop-shadow-2xl"
              />
            </div>

            {/* ── Floating card: Free Shipping ──────────── */}
            <div className="absolute bottom-6 right-0 lg:right-2 z-20 bg-white rounded-2xl shadow-hero px-4 py-3 flex items-center gap-3 border border-gray-100 max-w-[180px]">
              <div className="w-10 h-10 rounded-xl bg-brand-lightGreen flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <p className="font-bold text-brand-text text-sm leading-tight">
                  Free Shipping
                </p>
                <p className="text-xs text-brand-muted">On orders over $50</p>
              </div>
            </div>

            {/* ── Floating card: Fresh badge ─────────────── */}
            <div className="absolute top-6 left-0 lg:-left-4 z-20 bg-white rounded-2xl shadow-hero px-4 py-3 flex items-center gap-3 border border-gray-100">
              <span aria-hidden="true" className="text-2xl">
                🥗
              </span>
              <div>
                <p className="font-bold text-brand-text text-sm">100% Fresh</p>
                <p className="text-xs text-brand-muted">Farm to door</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
