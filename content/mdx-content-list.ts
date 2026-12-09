export interface MdxArticle {
  id: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl?: string;
  slug: string;
}

export const mdxArticles: MdxArticle[] = [
  {
    id: "mdx-2",
    title: "How to Build a Portfolio with Next.js",
    summary:
      "A practical walkthrough on structuring a fast, modern developer portfolio with Next.js App Router, Tailwind CSS, and MDX.",
    date: "May 19, 2025",
    readTime: "5 min read",
    category: "Engineering",
    slug: "build-portfolio-nextjs",
  },
  {
    id: "mdx-1",
    title: "Welcome to My Digital Garden",
    summary:
      "Why I write about frontend architecture, design systems, and lessons learned building production web apps.",
    date: "May 19, 2025",
    readTime: "2 min read",
    category: "Notes",
    slug: "welcome",
  },
];

export const staticArticles: MdxArticle[] = mdxArticles;

export default function getArticleList(): MdxArticle[] {
  return mdxArticles;
}
