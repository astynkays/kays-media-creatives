import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function CTASection() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Ready to build a brand people remember?
          </h2>
          <p className="text-lg text-black-700 leading-relaxed mb-10 max-w-xl">
            Let&apos;s discuss your project. Whether you need a complete brand
            identity, a new website, or marketing materials — we&apos;re here to
            help.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button href="/contact" size="lg">
              Start a Project
            </Button>
            <WhatsAppButton className="text-black-900 hover:text-black" />
          </div>
        </div>
      </Container>
    </section>
  );
}
