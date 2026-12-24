import { InsightPost } from "@/types";

export const insightPosts: InsightPost[] = [
  {
    title: "Why Your Business Needs a Strong Visual Identity",
    slug: "why-your-business-needs-a-strong-visual-identity",
    excerpt:
      "A strong visual identity is more than a logo. It's the complete system of colors, typography, imagery, and tone that makes your brand instantly recognizable and professionally credible.",
    content: `
## First Impressions Are Visual

Before a potential client reads a single word about your business, they see your brand. The colors, the logo, the typography — these elements communicate who you are before any pitch or proposal.

## Consistency Builds Trust

When your brand looks the same across every platform — your website, social media, business cards, and packaging — it signals professionalism and reliability. Inconsistent branding creates confusion and erodes trust.

## Standing Out in a Crowded Market

In competitive markets like Zambia and Zimbabwe, businesses that invest in professional branding immediately differentiate themselves. A well-designed identity helps you compete not just locally, but internationally.

## The Foundation for Growth

A strong visual identity system scales with your business. Whether you're launching a new product, expanding to a new city, or pitching to investors, your brand identity works as a foundation for every business decision.

## Conclusion

Investing in brand identity is not an expense — it's a foundation. It affects how clients perceive you, how confidently you present your business, and how effectively you can grow.
    `,
    date: "2026-08-15",
    category: "Branding",
    author: "Kays Media",
    published: true,
  },
  {
    title: "What Makes a Website Actually Work for Your Business",
    slug: "what-makes-a-website-work-for-your-business",
    excerpt:
      "A business website should do more than exist. It should convert visitors into clients. Here's what separates effective websites from digital placeholders.",
    content: `
## Clarity Above All

The best business websites answer three questions within seconds: What do you do? Who do you serve? What should I do next? If visitors have to hunt for this information, you've already lost them.

## Design That Supports the Message

Good web design doesn't compete with your content — it amplifies it. Clean layouts, readable typography, and intentional whitespace guide visitors toward action rather than distracting them.

## Mobile-First Is Business-First

In Africa, mobile browsing dominates. A website that doesn't work flawlessly on phones is a website that turns away the majority of your potential clients.

## Speed Is a Feature

Slow websites kill conversions. Every extra second of load time increases bounce rates. Performance optimization isn't technical vanity — it's business-critical.

## Conclusion

Your website is often the first real interaction a client has with your business. Make it count with clarity, design that serves the message, and technical excellence.
    `,
    date: "2026-08-10",
    category: "Web Design",
    author: "Kays Media",
    published: true,
  },
];

export function getPublishedPosts(): InsightPost[] {
  return insightPosts.filter((p) => p.published);
}

export function getPostBySlug(slug: string): InsightPost | undefined {
  return insightPosts.find((p) => p.slug === slug);
}
