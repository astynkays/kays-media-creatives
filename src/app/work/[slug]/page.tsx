import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { getProjectBySlug, projects } from "@/content/projects";
import { siteConfig } from "@/content/site-config";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Work | ${siteConfig.siteName}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="pt-16 pb-24 lg:pb-14">
      <Container>
        <Link href="/work" className="inline-flex items-center gap-2 text-sm text-black-600 hover:text-black mb-12 transition-colors">
          <ArrowLeft size={16} /> Back to Work
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand mb-4 block">
              {project.category.replace("-", " ")}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-6">
              {project.title}
            </h1>
            <p className="text-lg text-black-700 leading-relaxed mb-8">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.services.map((s) => (
                <span key={s} className="px-3 py-1 bg-brand-50 text-black-700 text-xs font-medium">{s}</span>
              ))}
            </div>
            {project.clientVisibility === "public" && project.clientName && (
              <p className="text-sm text-black-500">
                Client: <span className="text-black">{project.clientName}</span>
              </p>
            )}
          </div>
          <div className="relative aspect-[4/3] bg-black-100">
            <Image src={project.featuredImage} alt={project.title} fill className="object-cover" priority />
          </div>
        </div>

        {project.images.length > 1 && (
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {project.images.slice(1).map((img, i) => (
              <div key={i} className="relative aspect-[4/3] bg-brand">
                <Image src={img} alt={`${project.title} ${i + 2}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        )}

        <div className="border-t border-black-200 pt-12">
          <div className="flex items-center justify-between">
            <span className="text-sm text-black-500">Next Project</span>
            <Link href={`/work/${nextProject.slug}`} className="inline-flex items-center gap-2 text-lg font-bold text-black hover:text-brand transition-colors">
              {nextProject.title} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
