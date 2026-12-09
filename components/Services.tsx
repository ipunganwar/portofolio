"use client";

import React from "react";
import { motion } from "motion/react";
import { Check, Code2, Gauge, Layers, Smartphone } from "lucide-react";
import { capabilitiesData, CapabilityItem } from "@/data/portfolio";

const iconMap: Record<CapabilityItem["icon"], React.ReactNode> = {
  code: <Code2 className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  smartphone: <Smartphone className="w-5 h-5" />,
  gauge: <Gauge className="w-5 h-5" />,
};

export default function Services() {
  return (
    <section
      id="capabilities"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
            03 / Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white">
            How I help teams ship better products.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Whether joining as a Senior/Lead Frontend Engineer or partnering on
            a high-impact build, I focus on architecture, visual polish, and
            dependable execution.
          </p>
        </div>

        {/* 2x2 Capability Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {capabilitiesData.map((cap, idx) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-card-dark p-6 sm:p-8 hover:border-indigo-500/40 dark:hover:border-indigo-400/30 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 inline-flex items-center justify-center mb-5">
                  {iconMap[cap.icon]}
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {cap.title}
                </h3>

                <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {cap.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-zinc-100 dark:border-white/[0.06] space-y-2">
                {cap.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <Check className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
