import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.siteName}`,
  description: "Start a project with Kays Media Creatives. Fill out the inquiry form or reach out via WhatsApp.",
};

export default function ContactPage() {
  return (
    <div className="bg-brand-100 *:pt-16 pb-24 lg:pb-20">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionHeading
              eyebrow="Start a Project"
              title="Let's build something great together."
              description="Tell us about your project and we'll get back to you within 24 hours with next steps."
              className="mb-10"
            />
            <div className="space-y-4 text-black-700">
              <p className="text-sm">
                <span className="font-medium text-black">WhatsApp:</span>{" "}
                <WhatsAppButton />
              </p>
              <p className="text-sm">
                <span className="font-medium text-black">Email:</span>{" "}
                <a href={`mailto:${siteConfig.businessEmail}`} className="hover:text-brand transition-colors">
                  {siteConfig.businessEmail}
                </a>
              </p>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
