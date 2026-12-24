"use client";

import { Clock } from "lucide-react";
import { useRef } from "react";

import { cn } from "@/lib/utils/cn";

export interface TimePickerProps {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  id?: string;
  "aria-label"?: string;
}

function openPicker(input: HTMLInputElement | null) {
  if (!input) return;
  try {
    input.showPicker();
  } catch {
    input.focus();
  }
}

/**
 * Styled native single time picker.
 * LAYOUT: Full-width `h-10` field with clock icon; entire box opens the picker.
 */
export function TimePicker({
  value = "",
  onChange,
  className,
  id,
  "aria-label": ariaLabel,
}: TimePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={cn("relative w-full cursor-pointer", className)}
      onClick={() => openPicker(inputRef.current)}
    >
      <Clock
        className="pointer-events-none absolute top-1/2 left-2.5 z-10 size-4 -translate-y-1/2 text-[#898E99]"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id={id}
        type="time"
        value={value}
        aria-label={ariaLabel}
        onChange={(e) => onChange?.(e.target.value)}
        onClick={(e) => {
          e.stopPropagation();
          openPicker(e.currentTarget);
        }}
        className={cn(
          "font-manrope relative h-10 w-full cursor-pointer rounded-[4px] border border-black/20 bg-white py-1.5 pr-2.5 pl-9 text-sm outline-none focus:border-[#FD640F]",
          "[&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0",
          value ? "text-[#121212]" : "text-[#697076]",
        )}
      />
    </div>
  );
}
