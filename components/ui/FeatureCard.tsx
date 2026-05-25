import type { ComponentType } from "react";
import {
  Truck,
  ShieldCheck,
  BadgeCheck,
  Headphones,
  LucideProps,
} from "lucide-react";
import type { Feature } from "@/lib/data";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  Truck,
  ShieldCheck,
  BadgeCheck,
  Headphones,
};

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = iconMap[feature.icon] ?? Truck;

  return (
    <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-cardHover hover:-translate-y-0.5 transition-all duration-200">
      {/* Icon container */}
      <div className="shrink-0 w-12 h-12 rounded-xl bg-brand-lightGreen flex items-center justify-center">
        <Icon
          aria-hidden="true"
          className="w-6 h-6 text-brand-green"
          strokeWidth={1.8}
        />
      </div>

      {/* Text */}
      <div>
        <h3 className="font-semibold text-brand-text text-sm mb-1">
          {feature.title}
        </h3>
        <p className="text-xs text-brand-muted leading-relaxed">
          {feature.description}
        </p>
      </div>
    </div>
  );
}
