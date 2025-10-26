"use client";

import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type InsightCardProps = {
  icon: LucideIcon;
  label: string;
  primaryValue: string;
  helper: string;
  accent?: "positive" | "negative";
  pulse?: boolean;
};

export function InsightCard({
  icon: Icon,
  label,
  primaryValue,
  helper,
  accent,
  pulse
}: InsightCardProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-subtle">
      {pulse && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-600">
          Live
        </span>
      )}
      <div
        className={cn(
          "mb-4 inline-flex items-center justify-center rounded-xl p-2",
          accent === "positive"
            ? "bg-emerald-100 text-emerald-600"
            : accent === "negative"
            ? "bg-rose-100 text-rose-600"
            : "bg-primary-500/10 text-primary-500"
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={1.7} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-neutral-900">{primaryValue}</p>
      <p className="mt-1 text-sm text-slate-600">{helper}</p>
    </article>
  );
}
