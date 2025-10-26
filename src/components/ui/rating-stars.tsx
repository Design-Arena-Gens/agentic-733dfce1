"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingStarsProps = {
  rating: number;
  size?: "sm" | "md";
};

export function RatingStars({ rating, size = "sm" }: RatingStarsProps) {
  const filledStars = Math.floor(rating);
  const hasHalf = rating - filledStars >= 0.5;
  const totalStars = 5;

  return (
    <div className="relative inline-flex items-center gap-1">
      {Array.from({ length: totalStars }).map((_, index) => {
        const starIndex = index + 1;
        const isFilled = starIndex <= filledStars;
        const isHalf = !isFilled && hasHalf && starIndex === filledStars + 1;
        return (
          <span
            key={starIndex}
            className={cn(
              "inline-flex",
              size === "md" ? "h-5 w-5" : "h-4 w-4",
              isHalf ? "text-amber-400" : isFilled ? "text-amber-500" : "text-slate-300"
            )}
          >
            <Star
              className={cn("h-full w-full", isFilled || isHalf ? "fill-current" : "fill-transparent")}
              strokeWidth={1.5}
            />
          </span>
        );
      })}
      <span className="ml-2 text-xs font-semibold text-slate-500">{rating.toFixed(1)}</span>
    </div>
  );
}
