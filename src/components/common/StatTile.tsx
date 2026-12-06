import { cn } from "@/lib/utils/cn";

export interface StatTileProps {
  label: string;
  value: string;
  className?: string;
}

/**
 * KPI tile — small label on top, bold number below.
 * LAYOUT: Fixed `h-20` white card (`rounded-[13px]`, `border-[#E8E9ED]`), label → value, space-between.
 * Used in a `grid-cols-2 sm:grid-cols-4` row by the admin management pages.
 */
export function StatTile({ label, value, className }: StatTileProps) {
  return (
    <div
      className={cn(
        "flex h-20 flex-col justify-between rounded-[13px] border border-[#E8E9ED] bg-white p-3.75",
        className,
      )}
    >
      <p className="font-plus-jakarta-sans text-xs font-semibold text-[#697386] sm:text-sm">
        {label}
      </p>
      <p className="font-manrope text-lg font-extrabold text-[#121212] sm:text-[21px]">
        {value}
      </p>
    </div>
  );
}
