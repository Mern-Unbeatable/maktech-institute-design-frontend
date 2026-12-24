"use client";

import { cn } from "@/lib/utils/cn";

export type WeekdayId = "sat" | "sun" | "mon" | "tue" | "wed" | "thu" | "fri";

export interface DayOption {
  id: WeekdayId;
  label: string;
  shortLabel: string;
}

export interface DayMultiSelectProps {
  value?: WeekdayId[];
  onChange?: (value: WeekdayId[]) => void;
  options: DayOption[];
  className?: string;
  "aria-label"?: string;
}

/**
 * Multi-select weekday picker.
 * LAYOUT: Wrap row of compact toggle chips; selected = orange fill.
 */
export function DayMultiSelect({
  value = [],
  onChange,
  options,
  className,
  "aria-label": ariaLabel,
}: DayMultiSelectProps) {
  const selected = new Set(value);

  const toggle = (id: WeekdayId) => {
    const next = selected.has(id)
      ? value.filter((day) => day !== id)
      : [...value, id];
    onChange?.(next);
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "flex min-h-10 w-full flex-wrap content-center items-center gap-1.5 rounded-[4px] border border-black/20 bg-white px-2 py-1.5",
        className,
      )}
    >
      {options.map((day) => {
        const isActive = selected.has(day.id);
        return (
          <button
            key={day.id}
            type="button"
            aria-pressed={isActive}
            aria-label={day.label}
            title={day.label}
            onClick={() => toggle(day.id)}
            className={cn(
              "font-plus-jakarta-sans inline-flex h-7 min-w-8 cursor-pointer items-center justify-center rounded-[4px] px-1.5 text-xs font-medium transition-colors",
              isActive
                ? "bg-[#FD640F] text-white"
                : "bg-[#F3F4F6] text-[#697076] hover:bg-[#E8E9ED]",
            )}
          >
            {day.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
