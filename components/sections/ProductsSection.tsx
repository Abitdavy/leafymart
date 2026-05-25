"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/lib/data";

// Derive tabs dynamically from product data — always in sync
const allCategories = Array.from(
  new Set(products.map((p) => p.category)),
).sort();
const tabs = ["All", ...allCategories];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? products
      : products.filter((p) => p.category === activeTab);

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="products-heading"
    >
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-label">Our Products</p>
            <h2 id="products-heading" className="section-title">
              Featured Products
            </h2>
          </div>
          <Link
            href="/categories"
            className="hidden sm:flex items-center gap-1.5 text-brand-green font-semibold text-sm hover:gap-2.5 transition-all duration-200"
          >
            View all products
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === tab
                  ? "bg-brand-green text-white shadow-sm"
                  : "bg-gray-100 text-brand-muted hover:bg-brand-lightGreen hover:text-brand-green"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          role="tabpanel"
          aria-label={`${activeTab} products`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-brand-muted">
            <p className="text-4xl mb-3" aria-hidden="true">
              🛒
            </p>
            <p className="font-medium">No products found in this category.</p>
          </div>
        )}

        {/* Mobile view all */}
        <div className="flex justify-center mt-10 sm:hidden">
          <Link
            href="/categories"
            className="flex items-center gap-1.5 text-brand-green font-semibold text-sm border border-brand-greenBorder px-5 py-2.5 rounded-xl hover:bg-brand-lightGreen transition-colors"
          >
            View all products
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
