"use client";

import { ArrowUpRight, Minus, TrendingDown } from "lucide-react";

type SentimentSummaryProps = {
  positive: number;
  neutral: number;
  negative: number;
  distribution: {
    label: string;
    value: number;
    trend: number;
  }[];
};

export function SentimentSummary({ positive, neutral, negative, distribution }: SentimentSummaryProps) {
  const total = positive + neutral + negative || 1;
  const positivePct = Math.round((positive / total) * 100);
  const negativePct = Math.round((negative / total) * 100);

  return (
    <section className="grid gap-4 rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-white to-primary-50 p-5 shadow-subtle md:grid-cols-[0.8fr,1fr]">
      <div className="flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Sentiment Health
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-neutral-900">
            {positivePct}% guests leave delighted
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Negative mentions at {negativePct}% this week. Focus areas highlighted for quick wins.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <ProgressRing label="Positive" value={positive} color="bg-emerald-500" />
          <ProgressRing label="Neutral" value={neutral} color="bg-slate-400" />
          <ProgressRing label="Negative" value={negative} color="bg-rose-500" />
        </div>
      </div>

      <div className="grid gap-3">
        {distribution.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 rounded-xl border border-white/60 bg-white/80 px-4 py-3 shadow-sm backdrop-blur"
          >
            <div>
              <p className="text-sm font-semibold text-neutral-900">{item.label}</p>
              <p className="text-xs text-slate-500">Mentions this week</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg font-semibold text-neutral-900">{item.value}</span>
              <TrendPill value={item.trend} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type ProgressRingProps = {
  label: string;
  value: number;
  color: string;
};

function ProgressRing({ label, value, color }: ProgressRingProps) {
  const circumference = 2 * Math.PI * 28;
  const progress = Math.min(Math.max(value / 100, 0), 1);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-16 w-16">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64">
          <circle
            className="text-slate-200"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            r="28"
            cx="32"
            cy="32"
          />
          <circle
            className={color}
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference - progress * circumference}
            strokeLinecap="round"
            fill="transparent"
            r="28"
            cx="32"
            cy="32"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-neutral-900">
          {Math.round(progress * 100)}%
        </span>
      </div>
      <span className="text-xs font-medium text-slate-500">{label}</span>
    </div>
  );
}

function TrendPill({ value }: { value: number }) {
  if (value > 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-600">
        <ArrowUpRight size={14} />
        {value}%
      </span>
    );
  }
  if (value < 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-1 text-xs font-medium text-rose-600">
        <TrendingDown size={14} />
        {value}%
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
      <Minus size={14} />
      Stable
    </span>
  );
}
