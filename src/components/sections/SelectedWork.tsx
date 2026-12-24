"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects, projectCategories } from "@/content/projects";

export default function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="py-12 lg:py-20 bg-brand-100">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected Work"
          className="mb-12"
        />

        <div className="flex flex-wrap gap-3 mb-12">
          {projectCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 text-sm font-medium transition-colors border ${
                activeCategory === cat.value
                  ? "bg-black text-white border-black"
                  : "bg-white text-black-600 border-black-200 hover:border-black"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-black-200">
            <p className="text-black-500">
              Projects in this category coming soon.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
