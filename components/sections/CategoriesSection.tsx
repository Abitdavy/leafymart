import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CategoryCard from "@/components/ui/CategoryCard";
import { categories } from "@/lib/data";

export default function CategoriesSection() {
  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "#f8fdf8" }}
      aria-labelledby="categories-heading"
    >
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="text-center sm:text-left">
            <p className="section-label">Browse Categories</p>
            <h2 id="categories-heading" className="section-title">
              Popular Categories
            </h2>
          </div>
          <Link
            href="/categories"
            className="hidden sm:flex items-center gap-1.5 text-brand-green font-semibold text-sm hover:gap-2.5 transition-all duration-200"
          >
            View all categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {/* Mobile: view all */}
        <div className="flex justify-center mt-8 sm:hidden">
          <Link
            href="/categories"
            className="flex items-center gap-1.5 text-brand-green font-semibold text-sm border border-brand-greenBorder px-5 py-2.5 rounded-xl hover:bg-brand-lightGreen transition-colors"
          >
            View all categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
