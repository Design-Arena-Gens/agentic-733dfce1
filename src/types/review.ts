export type Sentiment = "positive" | "neutral" | "negative";

export type Review = {
  id: string;
  guestName: string;
  platform: Platform;
  rating: number;
  title: string;
  snippet: string;
  fullReview: string;
  sentiment: Sentiment;
  postedAt: string;
};

export type Platform = "Google" | "MakeMyTrip" | "Booking.com" | "TripAdvisor";
