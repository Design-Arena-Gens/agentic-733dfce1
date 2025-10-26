"use client";

import { cn } from "@/lib/utils";
import type { Sentiment } from "@/types/review";

const sentimentCopy: Record<Sentiment, { label: string; color: string }> = {
  positive: {
    label: "Positive",
    color: "bg-emerald-500"
  },
  neutral: {
    label: "Neutral",
    color: "bg-slate-400"
  },
  negative: {
    label: "Negative",
    color: "bg-rose-500"
  }
};

type SentimentDotProps = {
  sentiment: Sentiment;
  withLabel?: boolean;
};

export function SentimentDot({ sentiment, withLabel }: SentimentDotProps) {
  const { label, color } = sentimentCopy[sentiment];

  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
      <span className={cn("h-2.5 w-2.5 rounded-full", color)} />
      {withLabel ? label : null}
    </span>
  );
}
