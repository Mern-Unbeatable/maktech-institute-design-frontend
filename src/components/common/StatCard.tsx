import {
  Briefcase,
  CheckCircle2,
  Code2,
  MessageCircle,
  MonitorPlay,
  type LucideIcon,
} from "lucide-react";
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

/** Icon matched to each solution-card topic (not a generic graduation mark). */
const STAT_ICONS: Record<string, LucideIcon> = {
  students: MonitorPlay,
  mentors: MessageCircle,
  placement: Briefcase,
  programs: Code2,
  aboutStudents: MonitorPlay,
  aboutMentors: MessageCircle,
  aboutPlacement: Briefcase,
  aboutPrograms: Code2,
};

function statText(
  t: ReturnType<typeof useTranslations>,
  key: string,
  fallback: string,
) {
  return t.has(key as never) ? String(t(key as never) || fallback) : fallback;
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
  const Icon = STAT_ICONS[item.itemKey] ?? MonitorPlay;

  const val = statText(t, `${item.itemKey}.value`, item.fallbackValue);
  const lbl = statText(t, `${item.itemKey}.label`, item.fallbackLabel);
  const desc = statText(t, `${item.itemKey}.description`, item.fallbackDescription);
  const hoverTitle = statText(
    t,
    `${item.itemKey}.hoverTitle`,
    item.fallbackHoverTitle || lbl,
  );

  const hoverKey = `${item.itemKey}.hoverPoints`;
  const rawHoverPoints = t.has(hoverKey as never) ? t.raw(hoverKey) : undefined;
  const hoverPoints = (
    Array.isArray(rawHoverPoints)
      ? (rawHoverPoints as string[])
      : (item.fallbackHoverPoints ?? [])
  ).filter(Boolean);

  // Bullet-separated copy (e.g. Career card) stacks as clean lines, not one cramped paragraph
  const descriptionLines = desc
    .split("•")
    .map((line) => line.trim())
    .filter(Boolean);
  const isStackedDescription = descriptionLines.length > 1;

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
          // Taller on mobile/tablet so front description + back bullets aren't clipped
          "relative h-full min-h-[280px] sm:min-h-[360px] md:min-h-[400px] lg:min-h-[420px] xl:min-h-[440px]",
          "cursor-pointer [transform-style:preserve-3d]",
          "transition-transform duration-700 [transition-timing-function:cubic-bezier(0.4,0.0,0.2,1)]",
          "group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]",
          "motion-reduce:transition-none motion-reduce:group-hover:[transform:none] motion-reduce:group-focus-within:[transform:none]",
        )}
      >
        {/* FRONT FACE — summary metric */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between overflow-hidden p-3.5 sm:p-4 md:p-5 lg:p-7",
            "[backface-visibility:hidden]",
          )}
        >
          <ChamferBackground fill="#FD640F1A" />

          <div className="relative z-10 flex flex-col">
            <div className="inline-flex size-7 items-center justify-center rounded-[6px] bg-[#FBD8BE] text-[#FD640F] sm:size-8 sm:rounded-[8px] lg:size-10">
              <Icon
                className="size-4 text-[#FD640F] sm:size-4.5 lg:size-5.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>

            <span className="font-manrope mt-3 text-xl font-extrabold tracking-tight text-[#FD640F] sm:mt-4 sm:text-2xl md:text-[26px] lg:mt-7 lg:text-[36px] lg:leading-none xl:text-[40px]">
              {val}
            </span>

            <span className="font-manrope mt-1 text-xs font-semibold text-[#FD640F] sm:mt-1.5 sm:text-sm lg:mt-2 lg:text-base">
              {lbl}
            </span>
          </div>

          <div className="relative z-10 mt-3 flex justify-end pb-2 sm:mt-4 sm:pb-3 lg:mt-8 lg:pb-1">
            {isStackedDescription ? (
              <ul className="font-plus-jakarta-sans flex max-w-[200px] flex-col items-start gap-1.5 text-left text-[12px] leading-snug font-normal text-[#E85402] sm:max-w-[220px] sm:gap-2 sm:text-[11px] md:max-w-[240px] md:text-xs md:leading-relaxed lg:max-w-[260px] lg:text-[14px]">
                {descriptionLines.map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <span
                      className="size-1 shrink-0 rounded-full bg-[#E85402]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-plus-jakarta-sans max-w-[150px] text-right text-[12px] leading-snug font-normal text-[#E85402] sm:max-w-[170px] sm:text-[11px] md:max-w-[185px] md:text-xs md:leading-relaxed lg:max-w-[230px] lg:text-[14px]">
                {desc}
              </p>
            )}
          </div>
        </div>

        {/* BACK FACE — valuable hover insight */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col overflow-y-auto overflow-x-hidden p-3.5 sm:p-4 md:p-5 lg:p-7",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            "motion-reduce:hidden",
          )}
        >
          <ChamferBackground fill="#FD640F" />

          <div className="relative z-10 flex min-h-full flex-col gap-2.5 sm:gap-4">
            <div className="inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] bg-white/20 text-white sm:size-9 sm:rounded-[8px] lg:size-10">
              <Icon
                className="size-4 text-white sm:size-5 lg:size-5.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>

            <div className="shrink-0">
              <p className="font-manrope text-[10px] font-bold tracking-[0.08em] text-white/80 uppercase sm:text-xs">
                {val} · {lbl}
              </p>
              <h3 className="font-manrope mt-1 text-sm font-bold leading-snug text-white sm:mt-2 sm:text-base lg:text-lg">
                {hoverTitle}
              </h3>
            </div>

            {hoverPoints.length > 0 && (
              <ul className="flex flex-col gap-1.5 pb-1 sm:gap-2">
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
