"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Clock } from "lucide-react";
import { mdxArticles } from "@/content/mdx-content-list";

export default function Articles() {
  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8">
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
          Writing &amp; Notes
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white">
          Articles
        </h1>
        <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          Thoughts, engineering patterns, and lessons learned building modern
          frontend systems, design systems, and web applications.
        </p>
      </div>

      <div className="space-y-4">
        {mdxArticles.map((article, idx) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
          >
            <Link
              href={`/articles/${article.slug}`}
              className="group block rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-6 sm:p-7 hover:border-zinc-300 dark:hover:border-white/[0.18] transition-all"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-3">
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                  {article.category}
                </span>
                <div className="flex items-center gap-3">
                  <span>{article.date}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-white/[0.1] inline-flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-950 transition-colors shrink-0 mt-1">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
