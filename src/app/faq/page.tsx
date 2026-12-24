import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQItem from "@/components/ui/FAQItem";
import { faqItems } from "@/content/faq";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `FAQ | ${siteConfig.siteName}`,
  description: "Frequently asked questions about Kays Media Creatives services, process, pricing, and working together.",
};

export default function FAQPage() {
  return (
    <div className="pt-16 pb-24 lg:pb-32">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions & Answers"
          description="Everything you need to know about working with Kays Media Creatives."
          className="mb-16 text-center"
        />
        <div>
          {faqItems.map((item, i) => (
            <FAQItem key={i} item={item} />
          ))}
        </div>
      </Container>
    </div>
  );
}
