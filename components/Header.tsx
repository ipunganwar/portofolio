"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { highlights, profile } from "@/data/portfolio";

export default function Header() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Subtle architectural grid + ambient radial spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full bg-indigo-500/15 dark:bg-indigo-500/20 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-zinc-200/90 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mb-7"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{profile.availability}</span>
          </motion.div>

          {/* Identity row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="flex items-center gap-3.5 mb-5"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-zinc-200 dark:ring-white/15 shrink-0">
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                priority
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-white">
                {profile.name}
              </p>
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                <span>{profile.role}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {profile.location}
                </span>
              </p>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.08] text-zinc-950 dark:text-white"
          >
            Building resilient,{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-violet-300 dark:to-indigo-400 bg-clip-text text-transparent">
              high-craft
            </span>{" "}
            web &amp; mobile interfaces.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl"
          >
            {profile.subheadline}
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <span>Start a conversation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-white/[0.03] text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-white/25 hover:bg-zinc-50 dark:hover:bg-white/[0.06] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-card-dark/80 backdrop-blur-sm p-4 sm:p-5"
            >
              <p className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
