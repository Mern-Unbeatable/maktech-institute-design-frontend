import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export interface StatTileProps {
  label: string;
  value: string;
  /** Optional icon shown at the top-right of the tile (e.g. a brand-orange Lucide icon). */
  icon?: ReactNode;
  className?: string;
}

/**
 * KPI tile — small label on top, bold number below. Optional icon sits top-right.
 * LAYOUT: Fixed `h-20` white card (`rounded-[13px]`, `border-[#E8E9ED]`), label (+ icon) → value, space-between.
 * Used in a `grid-cols-2 sm:grid-cols-4` row by the admin management pages, and a 7-up row on analytics.
 */
export function StatTile({ label, value, icon, className }: StatTileProps) {
  return (
    <div
      className={cn(
        "flex h-20 flex-col justify-between rounded-[13px] border border-[#E8E9ED] bg-white p-3.75",
        className,
      )}
    >
      {icon ? (
        <div className="flex items-start justify-between gap-2">
          <p className="font-plus-jakarta-sans min-w-0 text-xs font-semibold text-[#697386] sm:text-sm">
            {label}
          </p>
          <span className="shrink-0 text-[#FD640F]" aria-hidden="true">
            {icon}
          </span>
        </div>
      ) : (
        <p className="font-plus-jakarta-sans text-xs font-semibold text-[#697386] sm:text-sm">
          {label}
        </p>
      )}
      <p className="font-manrope text-lg font-extrabold text-[#121212] sm:text-[21px]">
        {value}
      </p>
    </div>
  );
}
