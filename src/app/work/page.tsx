import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Work | ${siteConfig.siteName}`,
  description: "Explore our portfolio of brand identity, graphic design, web design, and motion graphics projects.",
};

export default function WorkPage() {
  return (
    <div className="pt-12 pb-20 lg:pb-20">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected Work"
          description="A collection of brand identities, designs, websites, and motion projects we've created for clients."
          className="mb-16"
        />
        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border border-dashed border-black-200">
            <p className="text-black-500 text-lg">Projects coming soon.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
