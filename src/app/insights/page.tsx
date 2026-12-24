import { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";
import { getPublishedPosts } from "@/content/insights";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Insights | ${siteConfig.siteName}`,
  description: "Articles on branding, design, web design, and building a professional digital presence.",
};

export default function InsightsPage() {
  const posts = getPublishedPosts();

  return (
    <div className="pt-16 pb-24 lg:pb-32">
      <Container>
        <SectionHeading
          eyebrow="Insights"
          title="Thoughts on design, branding, and digital presence."
          className="mb-16"
        />

        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16 max-w-4xl">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border border-dashed border-black-200">
            <p className="text-black-500">Articles coming soon.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
