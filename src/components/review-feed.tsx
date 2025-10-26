"use client";

import { cn } from "@/lib/utils";
import type { Review } from "@/types/review";
import { getPlatformTheme } from "@/lib/platform-theme";
import { PlatformBadge } from "@/components/ui/platform-badge";
import { SentimentDot } from "@/components/ui/sentiment-dot";
import { RatingStars } from "@/components/ui/rating-stars";

type ReviewFeedProps = {
  reviews: Review[];
  selectedReviewId: string;
  onSelect: (reviewId: string) => void;
};

export function ReviewFeed({ reviews, selectedReviewId, onSelect }: ReviewFeedProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-subtle">
      <header className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">Live Review Feed</h2>
          <p className="text-sm text-slate-500">Curated from 4 platforms · Sorted by newest</p>
        </div>
        <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700">
          Filter
        </button>
      </header>

      <div className="scroll-container max-h-[520px] space-y-2 overflow-y-auto px-4 py-4">
        {reviews.map((review) => {
          const theme = getPlatformTheme(review.platform);
          const isActive = review.id === selectedReviewId;
          return (
            <button
              key={review.id}
              type="button"
              onClick={() => onSelect(review.id)}
              className={cn(
                "group flex w-full flex-col gap-3 rounded-xl border px-4 py-3 text-left transition",
                isActive
                  ? "border-primary-200 bg-primary-50 shadow-sm"
                  : "border-transparent bg-white hover:border-slate-200 hover:bg-slate-50"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <PlatformBadge platform={review.platform} theme={theme} />
                  <span className="text-sm font-medium text-slate-600">{review.guestName}</span>
                </div>
                <SentimentDot sentiment={review.sentiment} />
              </div>
              <h3 className="text-base font-semibold text-neutral-900">{review.title}</h3>
              <p className="line-clamp-2 text-sm text-slate-600">{review.snippet}</p>

              <div className="flex items-center justify-between gap-3">
                <RatingStars rating={review.rating} />
                <span className="text-xs uppercase tracking-wide text-slate-500">
                  {new Date(review.postedAt).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric"
                  })}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
