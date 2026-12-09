"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { educationData, profile, skillGroups } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
            01 / About &amp; Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white">
            Engineering with product sense.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Portrait & Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 flex flex-col gap-5"
          >
            <div className="relative rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-2">
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden">
                <Image
                  src={profile.portrait}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                  <p className="text-sm font-medium text-white">
                    {profile.name}
                  </p>
                  <p className="text-xs font-mono text-zinc-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-indigo-400" />
                    {profile.location} · {profile.timezone}
                  </p>
                </div>
              </div>
            </div>

            {/* Education Card */}
            <div className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
                <GraduationCap className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                <span>Education</span>
              </div>
              <div className="space-y-4">
                {educationData.map((edu) => (
                  <div key={edu.program} className="text-sm">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-medium text-zinc-900 dark:text-white">
                        {edu.program}
                      </p>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative + Categorized Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-8 flex flex-col gap-6"
          >
            {/* Bio Card */}
            <div className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Background</span>
              </div>
              <div className="space-y-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                <p>
                  I&apos;m a Senior Frontend Engineer based in Jakarta with over{" "}
                  <strong className="font-medium text-zinc-950 dark:text-white">
                    7 years of production experience
                  </strong>{" "}
                  building web and mobile applications. Most notably, I spent
                  four years in the Payment Division at{" "}
                  <strong className="font-medium text-zinc-950 dark:text-white">
                    DANA Indonesia
                  </strong>
                  , shipping secure, high-throughput payment interfaces used at
                  national scale.
                </p>
                <p>
                  Since then, I&apos;ve partnered with enterprise and government
                  teams — including Sinarmas MSIG Insurance, LRT Jakarta (KAI),
                  and Kementerian Pedesaan — delivering type-safe Next.js, Vue,
                  and full-stack Node.js systems with an emphasis on clean
                  architecture, UI craft, and dependable delivery.
                </p>
              </div>
            </div>

            {/* Tech Stack Bento Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-5 hover:border-zinc-300 dark:hover:border-white/[0.15] transition-colors"
                >
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3.5">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 dark:bg-white/[0.05] text-zinc-800 dark:text-zinc-200 border border-zinc-200/70 dark:border-white/[0.06]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
