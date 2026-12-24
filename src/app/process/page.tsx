import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessSteps from "@/components/sections/ProcessSteps";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Process | ${siteConfig.siteName}`,
  description: "Our 6-step creative process: Discover, Define, Design, Refine, Deliver, Support.",
};

export default function ProcessPage() {
  return (
    <div className="pt-16 pb-24 lg:pb-32">
      <Container className="mb-16">
        <SectionHeading
          eyebrow="How We Work"
          title="A process designed for clarity and results."
          description="Every project follows a structured approach that keeps you informed, involved, and confident in the outcome."
        />
      </Container>
      <ProcessSteps />
    </div>
  );
}
