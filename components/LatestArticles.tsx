"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { mdxArticles } from "@/content/mdx-content-list";

export default function LatestArticles() {
  return (
    <section
      id="articles"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
              04 / Writing
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white">
              Latest articles &amp; notes.
            </h2>
          </div>

          <Link
            href="/articles"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors self-start sm:self-auto"
          >
            <span>View all articles</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mdxArticles.slice(0, 2).map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <Link
                href={`/articles/${article.slug}`}
                className="group block h-full rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-6 sm:p-7 hover:border-zinc-300 dark:hover:border-white/[0.18] transition-all"
              >
                <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-4">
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

                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {article.title}
                </h3>

                <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {article.summary}
                </p>

                <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-zinc-900 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  <span>Read article</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
