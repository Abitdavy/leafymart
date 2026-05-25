import FeatureCard from "@/components/ui/FeatureCard";
import { features } from "@/lib/data";

export default function FeaturesSection() {
  return (
    <section
      className="bg-white py-10 px-4 sm:px-6 lg:px-8 -mt-6 relative z-10"
      aria-label="Why choose LeafyMart"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
