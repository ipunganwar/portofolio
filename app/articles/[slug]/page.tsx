import { Suspense } from "react";
import Link from "next/link";
import { mdxArticles } from "@/content/mdx-content-list";
import ArticleContent from "@/components/ArticleContent";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const article = mdxArticles.find((a) => a.slug === slug);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isInArticle={true} />
      <main className="flex-1 pt-28 pb-24 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to articles</span>
          </Link>

          <Suspense
            fallback={
              <div className="animate-pulse space-y-4 py-10">
                <div className="h-9 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-3/4" />
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full mt-8" />
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6" />
              </div>
            }
          >
            {article ? (
              <ArticleContent
                slug={slug}
                title={article.title}
                date={article.date}
                readTime={article.readTime}
                category={article.category}
                imageUrl={article.imageUrl}
              />
            ) : (
              <div className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-card-dark p-10 text-center">
                <h1 className="text-2xl font-semibold text-zinc-950 dark:text-white mb-2">
                  Article not found
                </h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                  The article you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                >
                  Browse all articles
                </Link>
              </div>
            )}
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function generateStaticParams() {
  return mdxArticles.map((article) => ({
    slug: article.slug,
  }));
}

export const dynamicParams = true;
