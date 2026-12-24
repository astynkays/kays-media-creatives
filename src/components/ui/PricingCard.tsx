import { PricingPackage } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Check } from "lucide-react";
import Link from "next/link";

interface PricingCardProps {
  package: PricingPackage;
}

export default function PricingCard({ package: pkg }: PricingCardProps) {
  return (
    <div
      className={`relative p-8 border ${
        pkg.featured
          ? "border-brand bg-brand-50"
          : "border-black-200 bg-white"
      }`}
    >
      {pkg.featured && (
        <span className="absolute -top-3 left-8 px-3 py-1 bg-brand text-black text-xs font-semibold uppercase tracking-wider">
          Popular
        </span>
      )}
      <h3 className="text-xl font-bold text-black mb-2">{pkg.name}</h3>
      <p className="text-sm text-black-600 mb-6 min-h-[40px]">{pkg.description}</p>
      <div className="mb-8">
        {pkg.startingPrice !== null ? (
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-black">
              {formatPrice(pkg.startingPrice, pkg.currency)}
            </span>
            <span className="text-sm text-black-500">starting</span>
          </div>
        ) : (
          <span className="text-3xl font-bold text-black">Custom Quote</span>
        )}
      </div>
      <ul className="space-y-3 mb-8">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-black-700">
            <Check size={16} className="text-brand mt-0.5 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className={`block w-full text-center py-3 text-sm font-medium transition-colors ${
          pkg.featured
            ? "bg-black text-white hover:bg-black-800"
            : "bg-brand text-black hover:bg-brand-dark"
        }`}
      >
        {pkg.cta}
      </Link>
    </div>
  );
}
