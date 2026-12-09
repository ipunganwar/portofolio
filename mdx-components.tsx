import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";
import CodeBlock from "@/components/mdx/CodeBlock";
import Callout from "@/components/mdx/Callout";

export const mdxComponents: MDXComponents = {
  Callout,
  h1: ({ id, children, ...props }) => (
    <h1
      id={id}
      className="scroll-mt-28 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white mt-12 mb-5 leading-tight"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ id, children, ...props }) => (
    <h2
      id={id}
      className="group scroll-mt-28 text-[1.4rem] sm:text-2xl font-semibold tracking-[-0.025em] text-zinc-950 dark:text-white mt-12 mb-4 pb-2.5 border-b border-zinc-200/80 dark:border-white/[0.08] leading-snug"
      {...props}
    >
      {id ? (
        <a
          href={`#${id}`}
          className="inline-flex items-baseline gap-2 no-underline text-inherit"
        >
          <span>{children}</span>
          <span
            aria-hidden="true"
            className="font-mono text-base font-normal text-indigo-500/0 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors select-none"
          >
            #
          </span>
        </a>
      ) : (
        children
      )}
    </h2>
  ),
  h3: ({ id, children, ...props }) => (
    <h3
      id={id}
      className="group scroll-mt-28 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white mt-8 mb-3 leading-snug"
      {...props}
    >
      {id ? (
        <a
          href={`#${id}`}
          className="inline-flex items-baseline gap-1.5 no-underline text-inherit"
        >
          <span>{children}</span>
          <span
            aria-hidden="true"
            className="font-mono text-sm font-normal text-indigo-500/0 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors select-none"
          >
            #
          </span>
        </a>
      ) : (
        children
      )}
    </h3>
  ),
  p: ({ children, ...props }) => (
    <p
      className="my-5 text-[16px] sm:text-[16.5px] text-zinc-700 dark:text-zinc-300 leading-[1.82]"
      {...props}
    >
      {children}
    </p>
  ),
  strong: ({ children, ...props }) => (
    <strong
      className="font-semibold text-zinc-950 dark:text-white"
      {...props}
    >
      {children}
    </strong>
  ),
  a: ({ href = "", children, ...props }) => {
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-indigo-600 dark:text-indigo-400 underline underline-offset-4 decoration-indigo-500/40 hover:decoration-indigo-500 transition-colors"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className="font-medium text-indigo-600 dark:text-indigo-400 underline underline-offset-4 decoration-indigo-500/40 hover:decoration-indigo-500 transition-colors"
        {...props}
      >
        {children}
      </Link>
    );
  },
  ul: ({ children, ...props }) => (
    <ul
      className="list-disc pl-6 my-5 space-y-2.5 text-[16px] sm:text-[16.5px] text-zinc-700 dark:text-zinc-300 marker:text-indigo-500/70 dark:marker:text-indigo-400/70"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="list-decimal pl-6 my-5 space-y-2.5 text-[16px] sm:text-[16.5px] text-zinc-700 dark:text-zinc-300 marker:font-mono marker:text-sm marker:text-indigo-600 dark:marker:text-indigo-400"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="leading-[1.78] pl-1" {...props}>
      {children}
    </li>
  ),
  hr: (props) => (
    <hr
      className="my-10 border-0 h-px bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/15 to-transparent"
      {...props}
    />
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-7 rounded-r-xl border-l-[3px] border-indigo-500 bg-zinc-50/90 dark:bg-white/[0.03] px-5 py-4 text-zinc-700 dark:text-zinc-300 [&>p]:my-0 [&>p+p]:mt-2"
      {...props}
    >
      {children}
    </blockquote>
  ),
  code: ({ children, className, ...props }) => {
    const isCodeBlock =
      "data-theme" in props ||
      "data-language" in props ||
      (typeof className === "string" && className.includes("language-"));

    if (isCodeBlock) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }

    return (
      <code
        className="font-mono text-[0.86em] px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.08] text-zinc-900 dark:text-indigo-200 border border-zinc-200/80 dark:border-white/[0.08]"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children, ...props }) => <CodeBlock {...props}>{children}</CodeBlock>,
  figure: ({ children, className, ...props }) => (
    <figure className={`my-7 ${className ?? ""}`} {...props}>
      {children}
    </figure>
  ),
  table: ({ children, ...props }) => (
    <div className="my-7 overflow-x-auto rounded-xl border border-zinc-200/90 dark:border-white/[0.1]">
      <table
        className="w-full border-collapse text-left text-sm"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead
      className="bg-zinc-50 dark:bg-white/[0.04] border-b border-zinc-200/80 dark:border-white/[0.08] text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
      {...props}
    >
      {children}
    </thead>
  ),
  tbody: ({ children, ...props }) => (
    <tbody
      className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]"
      {...props}
    >
      {children}
    </tbody>
  ),
  tr: ({ children, ...props }) => (
    <tr
      className="hover:bg-zinc-50/70 dark:hover:bg-white/[0.02] transition-colors"
      {...props}
    >
      {children}
    </tr>
  ),
  th: ({ children, ...props }) => (
    <th className="px-4 py-3 font-semibold" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td
      className="px-4 py-3 text-zinc-700 dark:text-zinc-300 align-top"
      {...props}
    >
      {children}
    </td>
  ),
  img: ({ src, alt }) => (
    <div className="my-7 overflow-hidden rounded-xl border border-zinc-200/80 dark:border-white/[0.08]">
      <Image
        src={src as string}
        alt={(alt as string) || ""}
        width={800}
        height={450}
        className="w-full h-auto"
      />
    </div>
  ),
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...mdxComponents,
    ...components,
  };
}
