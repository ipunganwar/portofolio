"use client";

import React from "react";
import { motion } from "motion/react";
import { Briefcase, Building2, Calendar, Download } from "lucide-react";
import { experienceData, profile } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
              02 / Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white">
              Where I&apos;ve shipped production code.
            </h2>
          </div>

          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors self-start sm:self-auto"
          >
            <Download className="w-4 h-4" />
            <span>Full Resume (PDF)</span>
          </a>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6">
          {/* Vertical hairline on desktop */}
          <div className="hidden md:block absolute left-[220px] top-3 bottom-3 w-px bg-zinc-200 dark:bg-white/[0.08]" />

          {experienceData.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
              className="relative grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-10"
            >
              {/* Left Date / Meta */}
              <div className="md:text-right md:pr-6 pt-1">
                <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 inline-flex md:flex items-center md:justify-end gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 md:hidden" />
                  <span>{item.period}</span>
                </p>
                <div className="mt-2 inline-flex md:flex md:justify-end ml-3 md:ml-0">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono border ${
                      item.featured
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/25"
                        : "bg-zinc-100 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-white/[0.08]"
                    }`}
                  >
                    <Briefcase className="w-3 h-3" />
                    {item.type}
                  </span>
                </div>
              </div>

              {/* Timeline node dot */}
              <div
                className={`hidden md:block absolute left-[215px] top-2.5 w-[11px] h-[11px] rounded-full border-2 ${
                  item.featured
                    ? "bg-indigo-500 border-indigo-200 dark:border-indigo-950 ring-4 ring-indigo-500/15"
                    : "bg-white dark:bg-surface-dark border-zinc-300 dark:border-zinc-600"
                }`}
              />

              {/* Right Content Card */}
              <div
                className={`rounded-2xl border p-6 transition-colors ${
                  item.featured
                    ? "border-indigo-500/30 dark:border-indigo-400/25 bg-gradient-to-b from-indigo-500/[0.04] to-white dark:from-indigo-500/[0.07] dark:to-card-dark"
                    : "border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark hover:border-zinc-300 dark:hover:border-white/[0.15]"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-300 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Building2 className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                        {item.company}
                      </span>
                      {item.clientOrDivision && (
                        <>
                          <span className="text-zinc-400 dark:text-zinc-600">
                            ·
                          </span>
                          <span className="text-zinc-500 dark:text-zinc-400">
                            {item.clientOrDivision}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500/70 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-white/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
