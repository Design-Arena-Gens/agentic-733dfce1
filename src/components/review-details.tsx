"use client";

import { BrainCircuit, Sparkles, TrendingUp, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/types/review";
import { getPlatformTheme } from "@/lib/platform-theme";
import { PlatformBadge } from "@/components/ui/platform-badge";
import { RatingStars } from "@/components/ui/rating-stars";
import { SentimentDot } from "@/components/ui/sentiment-dot";

type ReviewDetailsProps = {
  review: Review | undefined;
};

const sentimentCopy: Record<Review["sentiment"], { title: string; tone: string }> = {
  positive: {
    title: "Guest delighted",
    tone: "Highlight in weekly GM update."
  },
  neutral: {
    title: "Opportunity to personalise",
    tone: "Small tweaks can turn this into a fan."
  },
  negative: {
    title: "Needs immediate attention",
    tone: "Escalate to on-ground experience manager."
  }
};

export function ReviewDetails({ review }: ReviewDetailsProps) {
  if (!review) {
    return (
      <aside className="flex min-h-[680px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white text-slate-500">
        Select a review to view AI insights.
      </aside>
    );
  }

  const theme = getPlatformTheme(review.platform);
  const aiInsight = sentimentCopy[review.sentiment];

  return (
    <aside className="flex min-h-[680px] flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-subtle">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <PlatformBadge platform={review.platform} theme={theme} size="lg" />
          <div>
            <h2 className="text-xl font-semibold text-neutral-900">{review.title}</h2>
            <p className="text-sm text-slate-500">
              Posted by {review.guestName} ·{" "}
              {new Date(review.postedAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <RatingStars rating={review.rating} size="md" />
          <SentimentDot sentiment={review.sentiment} withLabel />
        </div>
      </header>

      <article className="rounded-xl bg-slate-50 p-4">
        <p className="text-sm leading-relaxed text-slate-700">{review.fullReview}</p>
      </article>

      <section className="grid gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
            <BrainCircuit size={16} className="text-primary-500" />
            AI Sentiment Analysis
          </h3>
          <div className="mt-3 flex flex-col gap-3 rounded-lg border border-primary-100 bg-primary-50/70 p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary-500" />
              <p className="text-base font-semibold text-neutral-900">{aiInsight.title}</p>
            </div>
            <p className="text-sm text-slate-700">{aiInsight.tone}</p>
            <p className="text-xs text-primary-600">
              Top factors detected: Service warmth · F&B variety · Housekeeping turnaround
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4">
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
              <UserRound size={16} className="text-primary-500" />
              Guest Profile
            </h4>
            <ul className="text-sm text-slate-700">
              <li>• Repeat traveller from Delhi NCR</li>
              <li>• Prefers premium rooms with breakfast</li>
              <li>• Stayed 4 nights · Business trip</li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
              <TrendingUp size={16} className="text-primary-500" />
              Suggested Response Angle
            </h4>
            <p className="text-sm text-slate-700">
              Open with gratitude, acknowledge praise about staff, address concerns with a specific
              action plan, and extend a personalised offer for the next stay.
            </p>
          </div>
        </div>
      </section>
    </aside>
  );
}
