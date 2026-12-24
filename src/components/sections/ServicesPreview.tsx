import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import { services } from "@/content/services";
import Button from "@/components/ui/Button";

export default function ServicesPreview() {
  return (
    <section className="py-12 lg:py-20 bg-cream">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <SectionHeading
            eyebrow="What We Do"
            title="Services built for businesses that want to look professional."
          />
          <Button href="/services" variant="outline">
            View All Services
          </Button>
        </div>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
