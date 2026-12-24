import { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Kays Media Brand Identity",
    slug: "kays-media-brand-identity",
    category: "identity",
    description:
      "The complete brand identity system for Kays Media Creatives — from logo design to merchandise mockups, business cards, and brand guidelines. Built to communicate professionalism, creativity, and confidence across every touchpoint.",
    services: ["Logo Design", "Brand Identity", "Brand Guidelines", "Merchandise Design", "Stationery"],
    images: [
      "/projects/kays-media-brand-identity/featured.jpg",
    ],
    featuredImage: "/projects/kays-media-brand-identity/featured.jpg",
    date: "2026-08",
    featured: true,
    clientVisibility: "public",
    clientName: "Kays Media Creatives",
  },

  {
    title: "Tinalic Constructions Logo Design",
    slug: "tinalic-constructions-logo-design",
    category: "graphic-design",
    description:
      "The complete Logo Design for Tinalic Constructions.",
    services: ["Logo Design", "Brand Identity", "Brand Guidelines", "Merchandise Design", "Stationery"],
    images: [
      "/projects/tinalic-constructions-logo-design/featured.jpg",
    ],
    featuredImage: "/projects/tinalic-constructions-logo-design/featured.jpg",
    date: "2026-08",
    featured: true,
    clientVisibility: "public",
    clientName: "Tinalic Constructions",
  },

  {
    title: "Zimbros Logo Design",
    slug: "zimbros-logo-design",
    category: "graphic-design",
    description:
      "The complete Logo Design for ZIMBROS.",
    services: ["Logo Design", "Brand Identity", "Brand Guidelines", "Merchandise Design", "Stationery"],
    images: [
      "/projects/zimbros-logo-design/featured.jpg",
    ],
    featuredImage: "/projects/zimbros-logo-design/featured.png",
    date: "2026-08",
    featured: true,
    clientVisibility: "public",
    clientName: "ZIMBROS",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export const projectCategories = [
  { label: "All", value: "all" },
  { label: "Identity", value: "identity" },
  { label: "Graphic Design", value: "graphic-design" },
  { label: "Web", value: "web" },
  { label: "Motion", value: "motion" },
];
