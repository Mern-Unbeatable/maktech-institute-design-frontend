import { CheckCircle2, GraduationCap } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface StatItemDto {
  id: string;
  itemKey: string;
  fallbackValue: string;
  fallbackLabel: string;
  fallbackDescription: string;
  fallbackHoverTitle?: string;
  fallbackHoverPoints?: string[];
}

export interface StatCardProps {
  item: StatItemDto;
  stagger?: boolean;
  className?: string;
}

function ChamferBackground({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 280 380"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full"
      aria-hidden="true"
    >
      <path
        d="M 12 0 L 232 0 L 280 48 L 280 368 Q 280 380 268 380 L 48 380 L 0 332 L 0 12 Q 0 0 12 0 Z"
        fill={fill}
      />
    </svg>
  );
}

/**
 * Figma-translated Impact Stat Card with a valuable hover reveal.
 *
 * Front: value + label + short description.
 * Hover/focus: 180° flip to a solid brand-orange back with outcome title + proof points.
 */
export function StatCard({ item, stagger = false, className }: StatCardProps) {
  const t = useTranslations("stats.items");

  const val = t(`${item.itemKey}.value` as never) || item.fallbackValue;
  const lbl = t(`${item.itemKey}.label` as never) || item.fallbackLabel;
  const desc =
    t(`${item.itemKey}.description` as never) || item.fallbackDescription;
  const hoverTitle =
    t(`${item.itemKey}.hoverTitle` as never) ||
    item.fallbackHoverTitle ||
    lbl;

  const rawHoverPoints = t.raw(`${item.itemKey}.hoverPoints`);
  const hoverPoints = (
    Array.isArray(rawHoverPoints)
      ? (rawHoverPoints as string[])
      : (item.fallbackHoverPoints ?? [])
  ).filter(Boolean);

  return (
    <div
      className={cn(
        "group h-full [perspective:1400px]",
        stagger && "lg:translate-y-8 xl:translate-y-10",
        className,
      )}
    >
      <article
        tabIndex={0}
        aria-label={`${val} ${lbl}`}
        className={cn(
          "relative h-full min-h-[200px] sm:min-h-[280px] lg:min-h-[360px] xl:min-h-[380px]",
          "cursor-pointer [transform-style:preserve-3d]",
          "transition-transform duration-700 [transition-timing-function:cubic-bezier(0.4,0.0,0.2,1)]",
          "group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]",
          "motion-reduce:transition-none motion-reduce:group-hover:[transform:none] motion-reduce:group-focus-within:[transform:none]",
        )}
      >
        {/* FRONT FACE — summary metric */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between overflow-hidden p-3.5 sm:p-6 lg:p-7",
            "[backface-visibility:hidden]",
          )}
        >
          <ChamferBackground fill="#FD640F1A" />

          <div className="relative z-10 flex flex-col">
            <div className="inline-flex size-7 items-center justify-center rounded-[6px] bg-[#FBD8BE] text-[#FD640F] sm:size-9 sm:rounded-[8px] lg:size-10">
              <GraduationCap
                className="size-4 text-[#FD640F] sm:size-5 lg:size-5.5"
                aria-hidden="true"
              />
            </div>

            <span className="font-manrope mt-3 text-xl font-extrabold tracking-tight text-[#FD640F] sm:mt-6 sm:text-3xl lg:mt-7 lg:text-[42px] lg:leading-none">
              {val}
            </span>

            <span className="font-manrope mt-1 text-xs font-semibold text-[#FD640F] sm:mt-2 sm:text-sm lg:text-base">
              {lbl}
            </span>
          </div>

          <div className="relative z-10 mt-3 flex justify-end sm:mt-6 lg:mt-8">
            <p className="font-plus-jakarta-sans max-w-[125px] text-right text-[12px] leading-tight font-normal text-[#E85402] sm:max-w-[170px] sm:text-xs sm:leading-relaxed lg:max-w-[210px] lg:text-[14px]">
              {desc}
            </p>
          </div>
        </div>

        {/* BACK FACE — valuable hover insight */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between overflow-hidden p-3.5 sm:p-6 lg:p-7",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            "motion-reduce:hidden",
          )}
        >
          <ChamferBackground fill="#FD640F" />

          <div className="relative z-10 flex flex-col gap-3 sm:gap-4">
            <div className="inline-flex size-7 items-center justify-center rounded-[6px] bg-white/20 text-white sm:size-9 sm:rounded-[8px] lg:size-10">
              <GraduationCap
                className="size-4 text-white sm:size-5 lg:size-5.5"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="font-manrope text-[11px] font-bold tracking-[0.08em] text-white/80 uppercase sm:text-xs">
                {val} · {lbl}
              </p>
              <h3 className="font-manrope mt-1.5 text-sm font-bold leading-snug text-white sm:mt-2 sm:text-base lg:text-lg">
                {hoverTitle}
              </h3>
            </div>

            {hoverPoints.length > 0 && (
              <ul className="flex flex-col gap-1.5 sm:gap-2">
                {hoverPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-1.5 sm:gap-2"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-3.5 shrink-0 text-white/90 sm:size-4"
                      aria-hidden="true"
                    />
                    <span className="font-plus-jakarta-sans text-[11px] leading-snug text-white/95 sm:text-xs lg:text-[13px]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
