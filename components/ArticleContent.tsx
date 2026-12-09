"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Clock } from "lucide-react";

interface ArticleContentProps {
  slug: string;
  title?: string;
  date?: string;
  readTime?: string;
  category?: string;
  imageUrl?: string;
}

export default function ArticleContent({
  slug,
  title,
  date,
  readTime,
  category,
  imageUrl,
}: ArticleContentProps) {
  const MDXContent = useMemo(
    () =>
      dynamic(
        () =>
          import(`@/content/${slug}.mdx`).catch((err) => {
            console.error(`Error loading MDX file: ${err}`);
            // eslint-disable-next-line react/display-name
            return () => (
              <div className="py-10">
                <h2 className="text-xl font-semibold mb-2 text-zinc-950 dark:text-white">
                  Error Loading Content
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  The article content could not be loaded.
                </p>
              </div>
            );
          }),
        {
          loading: () => (
            <div className="animate-pulse space-y-3 py-6">
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-4/6" />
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
        <header className="pb-8 mb-8 border-b border-zinc-200/80 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-4">
            {category && (
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                {category}
              </span>
            )}
            {date && <span>{date}</span>}
            {readTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {readTime}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white leading-tight">
            {title}
          </h1>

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

      <article className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <MDXContent />
      </article>
    </div>
  );
}
