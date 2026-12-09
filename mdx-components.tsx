import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white mt-10 mb-4">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white mt-9 mb-3 pb-2 border-b border-zinc-200/70 dark:border-white/[0.08]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white mt-7 mb-2.5">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="my-4 text-base text-zinc-700 dark:text-zinc-300 leading-7">
        {children}
      </p>
    ),
    a: ({ href, children }) => (
      <Link
        href={href as string}
        className="text-indigo-600 dark:text-indigo-400 underline underline-offset-4 decoration-indigo-500/40 hover:decoration-indigo-500 transition-colors"
      >
        {children}
      </Link>
    ),
    ul: ({ children }) => (
      <ul className="list-disc pl-6 my-4 space-y-1.5 text-zinc-700 dark:text-zinc-300">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal pl-6 my-4 space-y-1.5 text-zinc-700 dark:text-zinc-300">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="leading-7">{children}</li>,
    code: ({ children }) => (
      <code className="font-mono text-[0.875em] px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.08] text-zinc-900 dark:text-indigo-200 border border-zinc-200/80 dark:border-white/[0.08]">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="my-6 p-4 rounded-xl overflow-x-auto bg-zinc-950 text-zinc-100 border border-zinc-800 font-mono text-sm leading-6 [&_code]:bg-transparent [&_code]:border-0 [&_code]:p-0 [&_code]:text-zinc-100">
        {children}
      </pre>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 pl-4 border-l-2 border-indigo-500 text-zinc-600 dark:text-zinc-400 italic">
        {children}
      </blockquote>
    ),
    img: ({ src, alt }) => (
      <div className="my-6 overflow-hidden rounded-xl border border-zinc-200/80 dark:border-white/[0.08]">
        <Image
          src={src as string}
          alt={alt as string}
          width={800}
          height={450}
          className="w-full h-auto"
        />
      </div>
    ),
    ...components,
  };
}
