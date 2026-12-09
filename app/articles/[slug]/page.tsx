import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { mdxArticles } from "@/content/mdx-content-list";
import { profile } from "@/data/portfolio";
import ArticleContent from "@/components/ArticleContent";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReadingProgress from "@/components/mdx/ReadingProgress";
import TableOfContents from "@/components/mdx/TableOfContents";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const articleIndex = mdxArticles.findIndex((a) => a.slug === slug);
  const article = articleIndex >= 0 ? mdxArticles[articleIndex] : undefined;
  const prevArticle =
    articleIndex > 0 ? mdxArticles[articleIndex - 1] : undefined;
  const nextArticle =
    articleIndex >= 0 && articleIndex < mdxArticles.length - 1
      ? mdxArticles[articleIndex + 1]
      : undefined;

  return (
    <div className="min-h-screen flex flex-col">
      <ReadingProgress />
      <Navbar isInArticle={true} />

      <main className="flex-1 pt-28 pb-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12 items-start">
            {/* Primary Reading Column */}
            <div className="max-w-3xl w-full mx-auto xl:mx-0">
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
                  <>
                    <ArticleContent
                      slug={slug}
                      title={article.title}
                      summary={article.summary}
                      date={article.date}
                      readTime={article.readTime}
                      category={article.category}
                      imageUrl={article.imageUrl}
                    />

                    {/* Author Bio Strip */}
                    <section
                      aria-label="About the author"
                      className="mt-14 pt-8 border-t border-zinc-200/80 dark:border-white/[0.08]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-5 sm:p-6">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-zinc-200 dark:ring-white/15 shrink-0">
                          <Image
                            src={profile.avatar}
                            alt={profile.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                              {profile.name}
                            </p>
                            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1">
                              · {profile.role} ·
                              <MapPin className="w-3 h-3" />
                              {profile.location}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            {profile.subheadline}
                          </p>
                        </div>
                      </div>
                    </section>

                    {/* Prev / Next Article Navigation */}
                    {(prevArticle || nextArticle) && (
                      <nav
                        aria-label="Article navigation"
                        className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
                      >
                        {prevArticle ? (
                          <Link
                            href={`/articles/${prevArticle.slug}`}
                            className="group rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-5 hover:border-zinc-300 dark:hover:border-white/[0.18] transition-all"
                          >
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                              <span>Previous article</span>
                            </span>
                            <p className="text-sm font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                              {prevArticle.title}
                            </p>
                          </Link>
                        ) : (
                          <div className="hidden sm:block" />
                        )}

                        {nextArticle && (
                          <Link
                            href={`/articles/${nextArticle.slug}`}
                            className="group rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-5 sm:text-right hover:border-zinc-300 dark:hover:border-white/[0.18] transition-all"
                          >
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2 sm:justify-end">
                              <span>Next article</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                            <p className="text-sm font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                              {nextArticle.title}
                            </p>
                          </Link>
                        )}
                      </nav>
                    )}
                  </>
                ) : (
                  <div className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-card-dark p-10 text-center">
                    <h1 className="text-2xl font-semibold text-zinc-950 dark:text-white mb-2">
                      Article not found
                    </h1>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                      The article you&apos;re looking for doesn&apos;t exist or
                      has been moved.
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

            {/* Sticky Desktop Table of Contents */}
            {article && (
              <aside className="hidden xl:block">
                <TableOfContents slug={slug} />
              </aside>
            )}
          </div>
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
