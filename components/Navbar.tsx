"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { profile } from "@/data/portfolio";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface NavbarProps {
  isInArticle?: boolean;
}

const homeLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Articles", href: "/articles", isRoute: true },
];

const articleLinks = [
  { label: "Home", href: "/", isRoute: true },
  { label: "All Articles", href: "/articles", isRoute: true },
  { label: "Selected Work", href: "/#work", isRoute: true },
  { label: "Contact", href: "/#contact", isRoute: true },
];

export default function Navbar({ isInArticle = false }: NavbarProps) {
  const { isDarkMode, toggleDarkMode, mounted } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const links = isInArticle ? articleLinks : homeLinks;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/[0.08]"
            : "py-5 bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-base font-semibold tracking-tight text-zinc-900 dark:text-white"
          >
            <span className="font-mono text-indigo-500 dark:text-indigo-400">
              ~/
            </span>
            <span>syaiful</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500 transition-transform duration-300 group-hover:scale-125" />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1 rounded-full px-2 py-1.5 bg-zinc-100/80 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.08]">
            {links.map((item) => (
              <li key={item.label}>
                {item.isRoute ? (
                  <Link
                    href={item.href}
                    className="px-3.5 py-1.5 rounded-full text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-white dark:hover:bg-white/[0.06] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="px-3.5 py-1.5 rounded-full text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-white dark:hover:bg-white/[0.06] transition-colors"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-white/20 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              {mounted ? (
                isDarkMode ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )
              ) : (
                <Sun className="w-4 h-4 opacity-0" />
              )}
            </button>

            <a
              href={isInArticle ? "/#contact" : "#contact"}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden w-9 h-9 rounded-full inline-flex items-center justify-center border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white dark:bg-card-dark border-l border-zinc-200 dark:border-white/[0.08] p-6 flex flex-col justify-between md:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
                    navigation
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-8 h-8 rounded-full inline-flex items-center justify-center border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <ul className="flex flex-col gap-1">
                  {links.map((item) => (
                    <li key={item.label}>
                      {item.isRoute ? (
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2.5 rounded-lg text-base font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2.5 rounded-lg text-base font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-zinc-200 dark:border-white/[0.08] flex flex-col gap-3">
                <a
                  href={isInArticle ? "/#contact" : "#contact"}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={profile.resumeUrl}
                  download
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300"
                >
                  Download Resume
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
