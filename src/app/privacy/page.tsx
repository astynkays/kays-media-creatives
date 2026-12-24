import { Metadata } from "next";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.siteName}`,
};

export default function PrivacyPage() {
  return (
    <div className="pt-16 pb-24 lg:pb-32">
      <Container className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-black-700 leading-relaxed">
          <p>
            Kays Media Creatives is committed to protecting your privacy. This
            Privacy Policy explains how we collect, use, and safeguard your
            information when you visit our website or use our services.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when
            you fill out our contact form. This may include your name, email
            address, phone number, company name, and project details.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">How We Use Your Information</h2>
          <p>
            We use the information we collect to respond to your inquiries,
            provide our services, communicate with you about projects, and
            improve our website and services.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal
            information. However, no method of transmission over the internet
            is 100% secure.
          </p>

          <h2 className="text-xl font-bold text-black mt-8 mb-4">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at{" "}
            <a href={`mailto:${siteConfig.businessEmail}`} className="text-brand hover:underline">
              {siteConfig.businessEmail}
            </a>.
          </p>

          <p className="text-sm text-black-500 mt-12">Last updated: August 2026</p>
        </div>
      </Container>
    </div>
  );
}
