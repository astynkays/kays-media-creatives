import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function BrandIntro() {
  return (
    <section className="py-10 lg:py-20 bg-brand-100">
      <Container>
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-25 items-start">
          <div>
            <SectionHeading
              eyebrow="About Kays Media"
              title="We create identities. We design experiences. We help brands show up differently."
            />
          </div>
          <div className="lg:pt-12">
            <p className="text-lg text-black-900 leading-relaxed mb-6">
              Based in South Africa and working with clients across the
              world, Kays Media Creatives partners with
              businesses, entrepreneurs, and organizations to build visual
              identities and digital presence that commands attention.
            </p>
            <p className="text-base text-black-900 leading-relaxed">
              We believe every business deserves to look as professional as the
              service it provides. From brand identity systems to websites and
              motion graphics, we deliver work that positions you to compete
              confidently — locally and internationally.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
