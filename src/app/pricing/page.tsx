import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/ui/PricingCard";
import { pricingPackages } from "@/content/pricing";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Pricing | ${siteConfig.siteName}`,
  description: "Transparent pricing for brand identity, web design, and custom creative projects. Starting prices and custom quotes available.",
};

export default function PricingPage() {
  const visible = pricingPackages.filter((p) => p.visibility === "visible");

  return (
    <div className="pt-16 pb-24 lg:pb-20">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Investment that scales with your business."
          description="Starting prices for common projects. Need something specific? Every custom project begins with a conversation."
          className="mb-16 max-w-2xl"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {visible.map((pkg) => (
            <PricingCard key={pkg.name} package={pkg} />
          ))}
        </div>

        <div className="text-center p-8 bg-brand-100">
          <p className="text-black-600 text-sm">
            All prices are starting estimates. Final quotes depend on project
            scope, complexity, and timeline.{" "}
            <a href="/contact" className="text-brand font-medium hover:underline">Contact us</a>{" "}
            for a detailed proposal.
          </p>
        </div>
      </Container>
    </div>
  );
}
