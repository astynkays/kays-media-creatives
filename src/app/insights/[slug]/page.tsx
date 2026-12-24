import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { getPublishedPosts, getPostBySlug } from "@/content/insights";
import { siteConfig } from "@/content/site-config";
import { formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: `${post.title} | Insights | ${siteConfig.siteName}`,
    description: post.excerpt,
  };
}

function renderContent(content: string) {
  const lines = content.split("\n");
  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <br key={i} />;
    if (trimmed.startsWith("## ")) {
      return <h2 key={i} className="text-2xl font-bold mt-10 mb-4">{trimmed.replace("## ", "")}</h2>;
    }
    return <p key={i} className="mb-4 leading-relaxed">{trimmed}</p>;
  });
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || !post.published) notFound();

  return (
    <div className="pt-16 pb-24 lg:pb-32">
      <Container className="max-w-3xl">
        <Link href="/insights" className="inline-flex items-center gap-2 text-sm text-black-600 hover:text-black mb-10 transition-colors">
          <ArrowLeft size={16} /> Back to Insights
        </Link>

        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">{post.category}</span>
          <span className="text-xs text-black-400 mx-2">·</span>
          <span className="text-xs text-black-400">{formatDate(post.date)}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-black leading-tight mb-10">{post.title}</h1>

        <article className="prose prose-lg max-w-none prose-headings:text-black prose-p:text-black-700 prose-a:text-brand hover:prose-a:text-brand-dark prose-strong:text-black">
          {renderContent(post.content)}
        </article>

        <div className="mt-16 pt-8 border-t border-black-200">
          <p className="text-sm text-black-500">
            Written by <span className="text-black font-medium">{post.author}</span>
          </p>
        </div>
      </Container>
    </div>
  );
}
