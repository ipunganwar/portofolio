"use client";

import React, { useEffect, useState } from "react";
import { List } from "lucide-react";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export default function TableOfContents({ slug }: { slug: string }) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const collectHeadings = () => {
      const article = document.querySelector("[data-article-body]");
      if (!article) return false;

      const headings = Array.from(
        article.querySelectorAll<HTMLHeadingElement>("h2[id], h3[id]")
      );
      if (headings.length === 0) return false;

      const parsed: TocItem[] = headings.map((el) => ({
        id: el.id,
        text: (el.textContent || "").replace(/^#\s*/, "").trim(),
        level: el.tagName === "H3" ? 3 : 2,
      }));
      setItems(parsed);
      setActiveId((prev) => prev || parsed[0].id);

      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (a, b) =>
                a.boundingClientRect.top - b.boundingClientRect.top
            );
          if (visible.length > 0) {
            setActiveId(visible[0].target.id);
          }
        },
        { rootMargin: "-96px 0px -65% 0px", threshold: 0 }
      );

      headings.forEach((h) => observer?.observe(h));
      return true;
    };

    if (!collectHeadings()) {
      const target = document.querySelector("[data-article-body]") || document.body;
      mutationObserver = new MutationObserver(() => {
        if (collectHeadings()) {
          mutationObserver?.disconnect();
        }
      });
      mutationObserver.observe(target, { childList: true, subtree: true });
    }

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [slug]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-28 text-sm"
    >
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-3.5">
        <List className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
        <span>On this page</span>
      </div>

      <ul className="space-y-1.5 border-l border-zinc-200/80 dark:border-white/[0.08]">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`block -ml-px border-l-2 py-1 text-[13px] leading-snug transition-colors ${
                  item.level === 3 ? "pl-6" : "pl-3.5"
                } ${
                  isActive
                    ? "border-indigo-500 text-indigo-600 dark:text-indigo-300 font-medium"
                    : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:border-zinc-300 dark:hover:border-white/20"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
