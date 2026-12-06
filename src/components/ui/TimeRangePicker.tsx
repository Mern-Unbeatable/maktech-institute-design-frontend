"use client";

import { Clock } from "lucide-react";

import { cn } from "@/lib/utils/cn";

export interface TimeRangePickerProps {
  /** Stored as `HH:mm-HH:mm` (24h). */
  value?: string;
  onChange?: (value: string) => void;
  startLabel?: string;
  endLabel?: string;
  className?: string;
  "aria-label"?: string;
}

function parseRange(value: string | undefined): { start: string; end: string } {
  if (!value) return { start: "", end: "" };
  const [start = "", end = ""] = value.split("-").map((part) => part.trim());
  return { start, end };
}

function toRange(start: string, end: string): string {
  if (!start && !end) return "";
  if (start && end) return `${start}-${end}`;
  return start || end;
}

function openPicker(input: HTMLInputElement) {
  try {
    input.showPicker();
  } catch {
    input.focus();
  }
}

const timeInputClassName =
  "min-w-0 flex-1 cursor-pointer bg-transparent text-sm outline-none " +
  "[&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 " +
  "[&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full " +
  "[&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0";

/**
 * Start/end time picker for class schedules.
 * LAYOUT: Two `type="time"` inputs in one bordered row; entire field opens the picker.
 */
export function TimeRangePicker({
  value = "",
  onChange,
  startLabel = "Start",
  endLabel = "End",
  className,
  "aria-label": ariaLabel,
}: TimeRangePickerProps) {
  const { start, end } = parseRange(value);

  return (
    <div
      className={cn(
        "font-manrope flex h-10 w-full cursor-pointer items-center gap-1.5 rounded-[4px] border border-black/20 bg-white px-2.5 focus-within:border-[#FD640F]",
        className,
      )}
      aria-label={ariaLabel}
    >
      <Clock className="pointer-events-none size-4 shrink-0 text-[#898E99]" aria-hidden="true" />
      <label className="relative flex min-w-0 flex-1 cursor-pointer items-center gap-1">
        <span className="sr-only">{startLabel}</span>
        <input
          type="time"
          value={start}
          onChange={(e) => onChange?.(toRange(e.target.value, end))}
          onClick={(e) => openPicker(e.currentTarget)}
          className={cn(
            timeInputClassName,
            start ? "text-[#121212]" : "text-[#697076]",
          )}
        />
      </label>
      <span className="shrink-0 text-xs text-[#898E99]" aria-hidden="true">
        –
      </span>
      <label className="relative flex min-w-0 flex-1 cursor-pointer items-center gap-1">
        <span className="sr-only">{endLabel}</span>
        <input
          type="time"
          value={end}
          onChange={(e) => onChange?.(toRange(start, e.target.value))}
          onClick={(e) => openPicker(e.currentTarget)}
          className={cn(
            timeInputClassName,
            end ? "text-[#121212]" : "text-[#697076]",
          )}
        />
      </label>
    </div>
  );
}
