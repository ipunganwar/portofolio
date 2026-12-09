"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Calendar, Clock } from "lucide-react";
import type { MDXComponents } from "mdx/types";
import { mdxComponents } from "@/mdx-components";

interface ArticleContentProps {
  slug: string;
  title?: string;
  summary?: string;
  date?: string;
  readTime?: string;
  category?: string;
  imageUrl?: string;
}

type MDXComponentType = React.ComponentType<{ components?: MDXComponents }>;

export default function ArticleContent({
  slug,
  title,
  summary,
  date,
  readTime,
  category,
  imageUrl,
}: ArticleContentProps) {
  const MDXContent = useMemo(
    () =>
      dynamic(
        () =>
          import(`@/content/${slug}.mdx`)
            .then((mod) => mod.default as MDXComponentType)
            .catch((err) => {
              console.error(`Error loading MDX file: ${err}`);
              const Fallback: MDXComponentType = () => (
                <div className="py-10">
                  <h2 className="text-xl font-semibold mb-2 text-zinc-950 dark:text-white">
                    Error Loading Content
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    The article content could not be loaded.
                  </p>
                </div>
              );
              return Fallback;
            }),
        {
          loading: () => (
            <div className="animate-pulse space-y-4 py-6">
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-11/12" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-4/5" />
              <div className="h-32 bg-zinc-200 dark:bg-zinc-800 rounded-xl w-full mt-6" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6" />
            </div>
          ),
          ssr: false,
        }
      ),
    [slug]
  );

  return (
    <div>
      {title && (
        <header className="pb-8 mb-9 border-b border-zinc-200/80 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-5">
            {category && (
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                {category}
              </span>
            )}
            {date && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {date}
              </span>
            )}
            {readTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {readTime}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-[2.35rem] font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white leading-[1.16]">
            {title}
          </h1>

          {summary && (
            <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {summary}
            </p>
          )}

          {imageUrl && (
            <div className="relative w-full aspect-[16/9] mt-8 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-white/[0.08]">
              <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          )}
        </header>
      )}

      <article data-article-body className="min-w-0">
        <MDXContent components={mdxComponents} />
      </article>
    </div>
  );
}
