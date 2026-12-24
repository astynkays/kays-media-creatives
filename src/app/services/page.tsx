import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site-config";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: `Services | ${siteConfig.siteName}`,
  description: "Brand Identity, Graphic Design, Web Design & Development, and Motion Graphics services for businesses across Africa.",
};

export default function ServicesPage() {
  return (
    <div className="pt-16 pb-24 lg:pb-20">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Services that help brands show up professionally."
          description="Every service is designed to solve real business problems, from establishing visual identity to building digital presence that converts."
          className="mb-16 max-w-3xl"
        />
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-20">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="bg-brand-100 p-8 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="border-black">
            <h3 className="text-xl font-bold text-black mb-2">Not sure what you need?</h3>
            <p className="text-black-600">Let's talk through your goals and recommend the right approach.</p>
          </div>
          <Button href="/contact">Start a Conversation</Button>
        </div>
      </Container>
    </div>
  );
}
