"use client";

import type { Platform } from "@/types/review";
import type { getPlatformTheme } from "@/lib/platform-theme";
import { cn } from "@/lib/utils";

type PlatformBadgeProps = {
  platform: Platform;
  theme: ReturnType<typeof getPlatformTheme>;
  size?: "md" | "lg";
};

export function PlatformBadge({ platform, theme, size = "md" }: PlatformBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm",
        theme.bg,
        theme.text,
        size === "lg" && "px-4 py-1.5 text-sm"
      )}
    >
      <span
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-full bg-white/80 text-[10px] font-bold text-slate-800",
          size === "lg" && "h-8 w-8 text-xs"
        )}
      >
        {theme.icon}
      </span>
      {platform}
    </span>
  );
}
