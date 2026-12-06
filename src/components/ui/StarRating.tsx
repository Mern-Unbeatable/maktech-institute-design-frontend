"use client";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils/cn";

export interface StarRatingProps {
  value?: number;
  onChange?: (value: number) => void;
  max?: number;
  className?: string;
  "aria-label"?: string;
}

/**
 * Interactive star rating (1–max).
 * LAYOUT: Horizontal row of star buttons; filled = `#FD640F`.
 */
export function StarRating({
  value = 0,
  onChange,
  max = 5,
  className,
  "aria-label": ariaLabel,
}: StarRatingProps) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn("flex items-center gap-1", className)}
    >
      {Array.from({ length: max }, (_, index) => {
        const starValue = index + 1;
        const filled = starValue <= value;
        return (
          <button
            key={starValue}
            type="button"
            role="radio"
            aria-checked={filled}
            aria-label={`${starValue}`}
            disabled={!onChange}
            onClick={() => onChange?.(starValue)}
            className={cn(
              "rounded p-0.5",
              onChange
                ? "cursor-pointer transition-transform hover:scale-105"
                : "cursor-default",
            )}
          >
            <Star
              className={cn(
                onChange ? "size-7 sm:size-8" : "size-4 sm:size-5",
                filled
                  ? "fill-[#FD640F] text-[#FD640F]"
                  : "fill-transparent text-[#CBD5E1]",
              )}
              strokeWidth={1.5}
            />
          </button>
        );
      })}
    </div>
  );
}
