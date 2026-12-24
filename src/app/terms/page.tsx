import { Metadata } from "next";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${siteConfig.siteName}`,
};

export default function TermsPage() {
  return (
    <div className="pt-16 pb-24 lg:pb-32">
      <Container className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-8">Terms & Conditions</h1>
        <div className="space-y-6 text-black-700 leading-relaxed">
          <p>
            By accessing and using the Kays Media Creatives website, you accept
            and agree to be bound by these Terms & Conditions.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">Services</h2>
          <p>
            Kays Media Creatives provides creative services including brand
            identity design, graphic design, web design & development, and
            motion graphics. All services are subject to a separate project
            agreement.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">Intellectual Property</h2>
          <p>
            All content on this website, including designs, text, and images,
            is the property of Kays Media Creatives unless otherwise stated.
            Unauthorized use is prohibited.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">Project Terms</h2>
          <p>
            Specific project terms including payment schedules, revision
            policies, and deliverables will be outlined in individual project
            proposals and agreements.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">Limitation of Liability</h2>
          <p>
            Kays Media Creatives shall not be liable for any indirect,
            incidental, or consequential damages arising from the use of our
            services or website.
          </p>

          <p className="text-sm text-black-500 mt-12">Last updated: August 2026</p>
        </div>
      </Container>
    </div>
  );
}
