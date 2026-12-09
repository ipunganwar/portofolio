"use client";

import React, { useRef, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  "data-language"?: string;
  "data-theme"?: string;
  children?: React.ReactNode;
}

const LANGUAGE_LABELS: Record<string, string> = {
  ts: "TypeScript",
  tsx: "TSX",
  js: "JavaScript",
  jsx: "JSX",
  bash: "Shell",
  sh: "Shell",
  css: "CSS",
  html: "HTML",
  json: "JSON",
  md: "Markdown",
  mdx: "MDX",
  sql: "SQL",
  yaml: "YAML",
  plaintext: "Code",
};

export default function CodeBlock({
  children,
  className,
  "data-language": dataLanguage,
  ...props
}: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const rawLang = (dataLanguage || "plaintext").toLowerCase();
  const label = LANGUAGE_LABELS[rawLang] || rawLang.toUpperCase();

  const handleCopy = async () => {
    const text = preRef.current?.textContent ?? "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="group my-7 overflow-hidden rounded-xl border border-zinc-200/90 dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0d0d11] shadow-sm">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-100/80 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
          <span className="font-mono text-[11px] font-medium tracking-wide uppercase text-zinc-600 dark:text-zinc-400">
            {label}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre
        ref={preRef}
        data-language={dataLanguage}
        className={`overflow-x-auto p-4 sm:p-5 font-mono text-[13.5px] leading-[1.7] [&_code]:bg-transparent [&_code]:border-0 [&_code]:p-0 [&_code]:text-inherit ${className ?? ""}`}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
