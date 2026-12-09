import React from "react";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";

type CalloutType = "note" | "tip" | "warning";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

const STYLES: Record<
  CalloutType,
  {
    wrapper: string;
    iconColor: string;
    titleColor: string;
    defaultTitle: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  note: {
    wrapper:
      "border-indigo-500/25 bg-indigo-50/70 dark:bg-indigo-500/[0.07] dark:border-indigo-400/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    titleColor: "text-indigo-950 dark:text-indigo-200",
    defaultTitle: "Note",
    Icon: Info,
  },
  tip: {
    wrapper:
      "border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-500/[0.07] dark:border-emerald-400/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    titleColor: "text-emerald-950 dark:text-emerald-200",
    defaultTitle: "Pro Tip",
    Icon: Lightbulb,
  },
  warning: {
    wrapper:
      "border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/[0.07] dark:border-amber-400/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    titleColor: "text-amber-950 dark:text-amber-200",
    defaultTitle: "Trade-off",
    Icon: AlertTriangle,
  },
};

export default function Callout({
  type = "note",
  title,
  children,
}: CalloutProps) {
  const config = STYLES[type] ?? STYLES.note;
  const Icon = config.Icon;

  return (
    <aside
      className={`my-7 rounded-xl border p-4 sm:p-5 ${config.wrapper}`}
      role="note"
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-4 h-4 mt-1 shrink-0 ${config.iconColor}`} />
        <div className="min-w-0 flex-1 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 [&>p]:my-0 [&>p+p]:mt-2.5">
          <p
            className={`font-mono text-xs font-semibold uppercase tracking-wider mb-1.5 ${config.titleColor}`}
          >
            {title || config.defaultTitle}
          </p>
          {children}
        </div>
      </div>
    </aside>
  );
}
