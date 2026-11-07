import { GraduationCap } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface StatItemDto {
  id: string;
  itemKey: string;
  fallbackValue: string;
  fallbackLabel: string;
  fallbackDescription: string;
}

export interface StatCardProps {
  item: StatItemDto;
  stagger?: boolean;
  className?: string;
}

/**
 * Figma-translated Impact Stat Card.
 *
 * LAYOUT ANATOMY:
 * - Background: #FD640F1A (10% opacity orange) fill with exact dual-chamfer vector shape
 *   (top-right & bottom-left 45-degree diagonal cuts, subtle top-left & bottom-right rounded corners radius 10).
 * - Top-left: GraduationCap icon badge with #FBD8BE solid fill and #FD640F icon.
 * - Center: Large stat number (#FD640F brand orange, 36-42px bold) + stat label (#FD640F).
 * - Bottom-right: Contextual description paragraph aligned to the right in #E85402.
 * - Stagger: Even index cards alternate downward on desktop (lg:translate-y-8).
 */
export function StatCard({ item, stagger = false, className }: StatCardProps) {
  const t = useTranslations("stats.items");

  const val = t(`${item.itemKey}.value` as never) || item.fallbackValue;
  const lbl = t(`${item.itemKey}.label` as never) || item.fallbackLabel;
  const desc =
    t(`${item.itemKey}.description` as never) || item.fallbackDescription;

  return (
    <div
      className={cn(
        "group h-full [perspective:1400px]",
        stagger && "lg:translate-y-8 xl:translate-y-10",
        className,
      )}
    >
      <article
        className={cn(
          "relative flex h-full min-h-[200px] flex-col justify-between overflow-visible p-3.5 sm:min-h-[280px] sm:p-6 lg:min-h-[360px] lg:p-7 xl:min-h-[380px]",
          "cursor-pointer [transform-style:preserve-3d] [transform-origin:center] will-change-transform",
          "transition-transform duration-[1200ms] [transition-timing-function:cubic-bezier(0.45,0.05,0.55,0.95)]",
          "group-hover:[transform:rotateY(360deg)]",
          "motion-reduce:transition-none motion-reduce:group-hover:[transform:none]",
        )}
      >
        {/* Dual-Chamfer Vector Background Shape with subtle 10-12px rounded corners */}
        <svg
          viewBox="0 0 280 380"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
          aria-hidden="true"
        >
          <path
            d="M 12 0 L 232 0 L 280 48 L 280 368 Q 280 380 268 380 L 48 380 L 0 332 L 0 12 Q 0 0 12 0 Z"
            fill="#FD640F1A"
            style={{ fill: "#FD640F1A" }}
          />
        </svg>

        {/* Top and Center Content */}
        <div className="relative z-10 flex flex-col">
          {/* Graduation Cap Badge (#FBD8BE solid background, #FD640F icon) */}
          <div className="inline-flex size-7 items-center justify-center rounded-[6px] bg-[#FBD8BE] text-[#FD640F] sm:size-9 sm:rounded-[8px] lg:size-10">
            <GraduationCap
              className="size-4 text-[#FD640F] sm:size-5 lg:size-5.5"
              aria-hidden="true"
            />
          </div>

          {/* Big Stat Value (#FD640F brand orange) */}
          <span className="font-manrope mt-3 text-xl font-extrabold tracking-tight text-[#FD640F] sm:mt-6 sm:text-3xl lg:mt-7 lg:text-[42px] lg:leading-none">
            {val}
          </span>

          {/* Stat Label (#FD640F brand orange) */}
          <span className="font-manrope mt-1 text-xs font-semibold text-[#FD640F] sm:mt-2 sm:text-sm lg:text-base">
            {lbl}
          </span>
        </div>

        {/* Bottom Right Description (#E85402) */}
        <div className="relative z-10 mt-3 flex justify-end sm:mt-6 lg:mt-8">
          <p className="font-plus-jakarta-sans max-w-[125px] text-right text-[12px] leading-tight font-normal text-[#E85402] sm:max-w-[170px] sm:text-xs sm:leading-relaxed lg:max-w-[210px] lg:text-[14px]">
            {desc}
          </p>
        </div>
      </article>
    </div>
  );
}

