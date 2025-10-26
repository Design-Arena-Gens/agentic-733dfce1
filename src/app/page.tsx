"use client";

import { useMemo, useState } from "react";
import { Sparkles, TrendingUp, MessageCircle } from "lucide-react";
import { ReviewDetails } from "@/components/review-details";
import { ReviewFeed } from "@/components/review-feed";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { InsightCard } from "@/components/ui/insight-card";
import { SentimentSummary } from "@/components/ui/sentiment-summary";
import type { Review } from "@/types/review";

const reviews: Review[] = [
  {
    id: "rvw-1",
    guestName: "Priya S.",
    platform: "Google",
    rating: 4.5,
    title: "Comfortable stay with great service",
    snippet:
      "Loved the courteous staff and quick room service. Breakfast spread was good but could use more local options.",
    fullReview:
      "Loved the courteous staff and quick room service. Breakfast spread was generous with continental choices, but adding more local options like idli and poha would make it perfect. Rooms were clean and the poolside cabanas were a delight during the evening.",
    sentiment: "positive",
    postedAt: "2024-05-18T09:25:00+05:30"
  },
  {
    id: "rvw-2",
    guestName: "Arjun M.",
    platform: "MakeMyTrip",
    rating: 3,
    title: "Average food, good location",
    snippet:
      "The location is spot on for business travellers, but the dinner buffet felt repetitive.",
    fullReview:
      "The location is spot on for business travellers, only 10 mins from the airport. Conference room facilities were well maintained. However, the dinner buffet felt repetitive over my three-night stay. Consider rotating the menu or adding more live counters.",
    sentiment: "neutral",
    postedAt: "2024-05-17T21:05:00+05:30"
  },
  {
    id: "rvw-3",
    guestName: "Neha K.",
    platform: "Booking.com",
    rating: 2,
    title: "Housekeeping needs attention",
    snippet:
      "Check-in was smooth but housekeeping skipped our floor twice. Linen replacement took repeated calls.",
    fullReview:
      "Check-in was smooth but housekeeping skipped our floor twice. Linen replacement took repeated calls. For a 5-star property this is not acceptable. Your front desk manager was helpful though and offered a late checkout to make up for the delay.",
    sentiment: "negative",
    postedAt: "2024-05-16T14:48:00+05:30"
  },
  {
    id: "rvw-4",
    guestName: "Rahul T.",
    platform: "TripAdvisor",
    rating: 4,
    title: "Excellent business amenities",
    snippet:
      "Boardroom and Wi-Fi were top-notch. Appreciated the quick tech support during our webcast.",
    fullReview:
      "Boardroom and Wi-Fi were top-notch. Appreciated the quick tech support during our webcast. Maybe add some ergonomic chairs in the breakout area. Airport shuttle timing communication could improve.",
    sentiment: "positive",
    postedAt: "2024-05-15T19:12:00+05:30"
  }
];

export default function Page() {
  const [selectedReviewId, setSelectedReviewId] = useState<string>(reviews[0]?.id ?? "");

  const selectedReview = useMemo(
    () => reviews.find((review) => review.id === selectedReviewId) ?? reviews[0],
    [selectedReviewId]
  );

  return (
    <main className="flex min-h-screen flex-col gap-6 px-6 pb-10 pt-8 lg:px-12 lg:pt-10">
      <DashboardHeader
        propertyName="Ritam Residency, Bengaluru"
        managerName="Namaste, Ritam!"
        lastSynced="Synced 12 mins ago"
      />

      <section className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <InsightCard
              icon={Sparkles}
              label="Response Queue"
              primaryValue="6 pending"
              helper="New reviews needing a personalised reply"
            />
            <InsightCard
              icon={TrendingUp}
              label="Booking.com Trending"
              primaryValue="+12% rating"
              helper="Past 30 days vs previous month"
              accent="positive"
            />
          </div>

          <SentimentSummary
            positive={58}
            neutral={22}
            negative={14}
            distribution={[
              { label: "Service", value: 42, trend: 4 },
              { label: "Dining", value: 27, trend: -6 },
              { label: "Cleanliness", value: 19, trend: -3 }
            ]}
          />

          <ReviewFeed
            reviews={reviews}
            selectedReviewId={selectedReviewId}
            onSelect={setSelectedReviewId}
          />
        </div>

        <ReviewDetails review={selectedReview} />
      </section>

      <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-subtle lg:grid-cols-3">
        <InsightCard
          icon={MessageCircle}
          label="Auto Reply Suggestions"
          primaryValue="Draft ready"
          helper="AI has drafted responses for 4 reviews today"
          pulse
        />
        <div className="rounded-xl bg-slate-100 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Voice of Guest
          </h3>
          <p className="mt-2 text-sm text-slate-700">
            Guests love the rooftop bar ambience. Flagged concerns around breakfast variety and
            housekeeping follow-ups.
          </p>
        </div>
        <div className="rounded-xl bg-slate-100 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Recommended Actions
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            <li>• Rotate breakfast live counters with local favourites Thu–Sun.</li>
            <li>• Enable housekeeping status alerts in staff app.</li>
            <li>• Share pool cabana upgrade offer for repeat guests.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
