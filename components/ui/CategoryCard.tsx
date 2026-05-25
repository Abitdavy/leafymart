import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/data";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={category.href}
      className="group flex flex-col items-center p-5 bg-white rounded-2xl border border-gray-100 shadow-card
                 hover:shadow-cardHover hover:-translate-y-1 transition-all duration-200"
    >
      {/* Image circle */}
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center mb-4 overflow-hidden transition-transform duration-200 group-hover:scale-105"
        style={{ backgroundColor: category.bgColor }}
      >
        <Image
          src={category.image}
          alt={category.name}
          width={96}
          height={96}
          className="w-20 h-20 object-cover"
        />
      </div>

      {/* Name */}
      <h3 className="text-sm font-semibold text-brand-text text-center leading-tight">
        {category.name}
      </h3>

      {/* Count + arrow */}
      <div className="flex items-center gap-1 mt-2 text-xs text-brand-muted">
        <span>{category.itemCount}</span>
        <ArrowRight
          aria-hidden="true"
          className="w-3.5 h-3.5 text-brand-green opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200"
        />
      </div>
    </Link>
  );
}
