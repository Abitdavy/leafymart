"use client";
// TODO: "use client" is required here for onClick handlers on cart/wishlist buttons (future cart state)

import Image from "next/image";
import { Star, ShoppingCart, Heart } from "lucide-react";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : null;

  return (
    <article className="group relative flex flex-col bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-cardHover hover:-translate-y-1 transition-all duration-200 overflow-hidden">
      {/* ── Badge ────────────────────────────────────────── */}
      {product.badge && (
        <span
          className={`absolute top-3 left-3 z-10 text-[11px] font-bold text-white px-2.5 py-1 rounded-full ${product.badgeColor ?? "bg-brand-green"}`}
        >
          {product.badge}
        </span>
      )}

      {/* ── Wishlist ─────────────────────────────────────── */}
      <button
        aria-label={`Add ${product.name} to wishlist`}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
      >
        <Heart
          aria-hidden="true"
          className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors"
        />
      </button>

      {/* ── Image ────────────────────────────────────────── */}
      <div className="relative h-44 bg-brand-lightGreen overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* ── Body ─────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-xs text-brand-muted mb-1">{product.category}</p>
        <h3 className="font-semibold text-brand-text text-sm leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                aria-hidden="true"
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "text-amber-400 fill-amber-400"
                    : "text-gray-200 fill-gray-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-brand-muted">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-end justify-between mt-auto gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-brand-green">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-brand-muted">{product.unit}</p>
          </div>

          {discount && (
            <span className="text-[11px] font-semibold text-red-500 bg-red-50 px-1.5 py-0.5 rounded-md">
              -{discount}%
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          className="mt-3 w-full flex items-center justify-center gap-2 bg-brand-lightGreen text-brand-green font-semibold
                     text-sm py-2.5 rounded-xl hover:bg-brand-green hover:text-white transition-all duration-200 active:scale-95"
        >
          <ShoppingCart aria-hidden="true" className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
