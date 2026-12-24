export interface Project {
  title: string;
  slug: string;
  category: "identity" | "graphic-design" | "web" | "motion";
  description: string;
  services: string[];
  images: string[];
  featuredImage: string;
  date: string;
  featured: boolean;
  clientVisibility: "public" | "private";
  clientName?: string;
  externalUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export interface PricingPackage {
  name: string;
  description: string;
  startingPrice: number | null;
  currency: string;
  features: string[];
  featured: boolean;
  cta: string;
  visibility: "visible" | "hidden";
  category: "starting" | "quote" | "custom";
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  testimonial: string;
  image?: string;
  visible: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface InsightPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  author: string;
  published: boolean;
}

export interface SiteConfig {
  siteUrl: string;
  siteName: string;
  whatsappNumber: string;
  businessEmail: string;
  social: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    linkedin?: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
}
