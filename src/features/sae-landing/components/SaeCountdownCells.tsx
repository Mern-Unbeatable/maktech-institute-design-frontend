import { cn } from "@/lib/utils/cn";

import { padZero, type CountdownParts } from "../hooks/useCountdown";

export interface SaeCountdownLabels {
  dayLabel: string;
  hourLabel: string;
  minLabel: string;
  secLabel: string;
}

export interface SaeCountdownCellsProps extends SaeCountdownLabels {
  parts: CountdownParts;
  /** `hero` = four dark tiles on a dark card; `popup` = one soft-orange strip on a white card */
  variant: "hero" | "popup";
}

/**
 * Four-unit countdown (days / hours / minutes / seconds).
 * LAYOUT: `grid grid-cols-4` — hero: separate dark tiles with gap; popup: one tinted strip with divided cells.
 */
export function SaeCountdownCells({
  parts,
  variant,
  dayLabel,
  hourLabel,
  minLabel,
  secLabel,
}: SaeCountdownCellsProps) {
  const cells = [
    { value: parts.days, label: dayLabel, accent: true },
    { value: parts.hours, label: hourLabel, accent: false },
    { value: parts.mins, label: minLabel, accent: false },
    { value: parts.secs, label: secLabel, accent: true },
  ];

  if (variant === "popup") {
    return (
      <div className="border-brand-action/30 bg-brand-table-header grid grid-cols-4 gap-2 rounded-xl border p-3 text-center">
        {cells.map((cell) => (
          <div key={cell.label}>
            <div
              className="font-manrope text-brand-action text-xl font-extrabold tabular-nums sm:text-2xl"
              suppressHydrationWarning
            >
              {padZero(cell.value)}
            </div>
            <div className="text-brand-hero-dark mt-0.5 text-[11px] font-semibold">
              {cell.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 text-center sm:gap-3">
      {cells.map((cell) => (
        <div
          key={cell.label}
          className="bg-brand-footer rounded-xl border border-white/10 px-1 py-3"
        >
          <div
            className={cn(
              "font-manrope text-2xl font-extrabold tabular-nums sm:text-3xl",
              cell.accent ? "text-brand-action" : "text-white",
            )}
            suppressHydrationWarning
          >
            {padZero(cell.value)}
          </div>
          <div className="mt-1 text-[11px] font-medium text-white/70">
            {cell.label}
          </div>
        </div>
      ))}
    </div>
  );
}
