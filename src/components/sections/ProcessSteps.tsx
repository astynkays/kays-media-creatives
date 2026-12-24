import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  { number: "01", title: "Discover", description: "Understand the client's goals, audience, and competitive landscape." },
  { number: "02", title: "Define", description: "Develop the creative direction and strategic approach." },
  { number: "03", title: "Design", description: "Build the visual solution with precision and intent." },
  { number: "04", title: "Refine", description: "Review, iterate, and improve based on feedback." },
  { number: "05", title: "Deliver", description: "Provide final files in all required formats." },
  { number: "06", title: "Support", description: "Continue supporting the client where applicable." },
];

export default function ProcessSteps() {
  return (
    <section className="py-4 lg:py-4 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="How we work"
          description="A structured approach that ensures every project is delivered with clarity, quality, and purpose."
          className="mb-16"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {steps.map((step) => (
            <div key={step.number} className="group">
              <span className="text-5xl font-bold text-brand-200 group-hover:text-brand transition-colors duration-300">
                {step.number}
              </span>
              <h3 className="text-xl font-bold text-black mt-4 mb-3">
                {step.title}
              </h3>
              <p className="text-black-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
