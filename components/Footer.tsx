"use client";

import React from "react";
import Link from "next/link";
import { profile } from "@/data/portfolio";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.08] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-white"
          >
            <span className="font-mono text-indigo-500 dark:text-indigo-400">
              ~/
            </span>
            <span>syaiful</span>
          </Link>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email</span>
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
