import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `About | ${siteConfig.siteName}`,
  description: "Learn about Kays Media Creatives — a professional creative agency helping brands across Africa build stronger identities and digital experiences.",
};

export default function AboutPage() {
  return (
    <div className="pt-16 pb-24 lg:pb-20 bg-cream">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          <SectionHeading
            eyebrow="About"
            title="A creative company built to help businesses present themselves with confidence."
          />
          <div className="lg:pt-12 space-y-6 text-black-700 leading-relaxed">
            <p>
              Kays Media Creatives was founded with a clear purpose: to help
              businesses establish visual identities and digital
              presence that matches the quality of their work.
            </p>
            <p>
              We partner with entrepreneurs, startups, small businesses, and
              organizations who understand that professional branding isn't a
              luxury — it's a competitive advantage.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          <div className="p-6 border border-black-200 bg-brand-100">
            <h3 className="text-lg font-bold text-black mb-3">Who We Are</h3>
            <p className="text-sm text-black-600 leading-relaxed">
              A creative agency focused on brand identity, graphic design, web
              development, and motion graphics for businesses ready to look
              professional.
            </p>
          </div>
          <div className="p-6 border border-black-200 bg-brand-100">
            <h3 className="text-lg font-bold text-black mb-3">What We Do</h3>
            <p className="text-sm text-black-600 leading-relaxed">
              We design visual identities, create marketing materials, build
              websites, and produce motion content that helps brands communicate
              with clarity and confidence.
            </p>
          </div>
          <div className="p-6 border border-black-200 bg-brand-100">
            <h3 className="text-lg font-bold text-black mb-3">Our Philosophy</h3>
            <p className="text-sm text-black-600 leading-relaxed">
              Every business deserves to look as professional as the service it
              provides. Good design is not decoration — it's strategic
              communication.
            </p>
          </div>
          <div className="p-6 border border-black-200 bg-brand-100">
            <h3 className="text-lg font-bold text-black mb-3">Our Approach</h3>
            <p className="text-sm text-black-600 leading-relaxed">
              We listen first, design second. Every project starts with
              understanding your goals, your audience, and the problem you're
              trying to solve.
            </p>
          </div>
        </div>

        <div className="border border-black-200 bg-brand-100 text-black p-8 lg:p-12">
          <h3 className="text-2xl font-bold mb-4">Why Kays Media?</h3>
          <div className="grid md:grid-cols-2 gap-6 text-black-400 text-sm leading-relaxed">
            <p>
              We understand the business landscape and design for markets
              that are mobile-first, visually driven, and increasingly
              competitive. Our work is built to perform locally and represent
              you internationally.
            </p>
            <p>
              We don't use templates. Every project is approached with fresh
              thinking and built around your specific goals. Our process is
              transparent, collaborative, and focused on delivering real
              business value.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
