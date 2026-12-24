import Link from "next/link";
import { InsightPost } from "@/types";
import { formatDate } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface BlogCardProps {
  post: InsightPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group">
      <Link href={`/insights/${post.slug}`}>
        <div className="mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            {post.category}
          </span>
          <span className="text-xs text-black-400 mx-2">·</span>
          <span className="text-xs text-black-400">{formatDate(post.date)}</span>
        </div>
        <h3 className="text-xl font-bold text-black mb-3 group-hover:text-brand transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="text-sm text-black-600 leading-relaxed mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        <span className="inline-flex items-center gap-2 text-sm font-medium text-black group-hover:text-brand transition-colors">
          Read article <ArrowRight size={14} />
        </span>
      </Link>
    </article>
  );
}
