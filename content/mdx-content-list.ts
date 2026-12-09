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
    id: "mdx-5",
    title: "The Product Engineer's Moat in the AI Era",
    summary:
      "When AI compresses code generation toward zero, the real engineering leverage shifts to problem framing, UX taste, system guardrails, and end-to-end ownership.",
    date: "Dec 2026",
    readTime: "6 min read",
    category: "AI & Product",
    slug: "product-engineer-ai-era",
  },
  {
    id: "mdx-4",
    title: "Designing Resilient AI-Native UIs",
    summary:
      "Practical frontend patterns for probabilistic systems — explicit AI state machines, Zod-validated structured outputs, streaming cancellation, and graceful fallbacks.",
    date: "Dec 2026",
    readTime: "7 min read",
    category: "AI Engineering",
    slug: "designing-resilient-ai-uis",
  },
  {
    id: "mdx-3",
    title: "Type-Safe Enterprise Frontends with Next.js, Zod & shadcn/ui",
    summary:
      "How schema-first validation, discriminated unions, and composable UI primitives keep complex enterprise portals resilient as they scale.",
    date: "May 2025",
    readTime: "6 min read",
    category: "Architecture",
    slug: "type-safe-enterprise-frontends",
  },
  {
    id: "mdx-2",
    title: "Architecting a Fast, Maintainable Developer Portfolio with Next.js",
    summary:
      "The architectural decisions behind this site — typed data modules, MDX rendering, Server/Client boundaries, and Core Web Vitals discipline.",
    date: "May 2025",
    readTime: "5 min read",
    category: "Engineering",
    slug: "build-portfolio-nextjs",
  },
  {
    id: "mdx-1",
    title: "Welcome to My Digital Garden",
    summary:
      "Notes from 7+ years of frontend engineering — why I write about architecture, UI craft, and lessons learned shipping production systems.",
    date: "May 2025",
    readTime: "2 min read",
    category: "Notes",
    slug: "welcome",
  },
];

export const staticArticles: MdxArticle[] = mdxArticles;

export default function getArticleList(): MdxArticle[] {
  return mdxArticles;
}
