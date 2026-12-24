import { cn } from "@/lib/utils/cn";

export interface HeroBadgeProps {
  className?: string;
  variant: "students" | "projects" | "future";
  count?: string;
  line1: string;
  line2: string;
}

/**
 * Users silhouette icon strictly matching Figma's vector node.
 * Uses currentColor with smooth 300ms ease-out transition between #FD640F and white on hover.
 */
function StudentsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("shrink-0 transition-colors duration-300 ease-out", className)}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 38c0-7.732 6.268-14 14-14s14 6.268 14 14"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="14" r="8" stroke="currentColor" strokeWidth="3.5" />
      <path
        d="M33 8.5c3.038 0 5.5 2.462 5.5 5.5 0 2.222-1.314 4.137-3.2 4.98"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M37 27.5c2.8 1.5 5 4.5 5 8.5"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 3-bar ascending growth chart icon matching Figma's vector node.
 * Uses currentColor with smooth 300ms ease-out transition between #FD640F and white on hover.
 */
function GrowthBarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("shrink-0 transition-colors duration-300 ease-out", className)}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      <rect x="0" y="24.75" width="11" height="16.5" rx="3.5" fill="currentColor" />
      <rect x="16.5" y="13.75" width="11" height="27.5" rx="3.5" fill="currentColor" />
      <rect x="33" y="2.75" width="11" height="38.5" rx="3.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Graduation cap icon matching Figma's vector node.
 * Uses currentColor with smooth 300ms ease-out transition between #FD640F and white on hover.
 */
function GraduationCapIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("shrink-0 transition-colors duration-300 ease-out", className)}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      <path d="M22 6L2 16.5L22 27L42 16.5L22 6Z" fill="currentColor" />
      <path
        d="M8.5 21V30C8.5 30 13.5 35 22 35C30.5 35 35.5 30 35.5 30V21"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M37 18.5V31.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Micro-card metric and value-proposition badges matching the Figma artboard.
 * On hover: smooth 300ms ease-out transition to #FD640F (bg-brand-action), icon and text become white, with zero scale.
 */
export function HeroBadge({ className, variant, count, line1, line2 }: HeroBadgeProps) {
  if (variant === "students") {
    return (
      <div
        className={cn(
          "group hover:bg-brand-action inline-flex cursor-pointer items-center gap-2 rounded-[16px] bg-white p-2.5 whitespace-nowrap shadow-[0px_4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:shadow-[0px_8px_25px_rgba(253,100,15,0.3)] sm:gap-2.5 sm:p-3 md:gap-2 md:p-2 lg:gap-3 lg:p-3.5 xl:gap-4 xl:rounded-[20px] xl:p-5",
          className,
        )}
      >
        <StudentsIcon className="text-brand-action size-8 shrink-0 transition-colors duration-300 ease-out group-hover:text-white md:size-6 lg:size-9 xl:size-11" />
        <div className="flex flex-col">
          {count ? (
            <span className="font-manrope text-brand-action text-lg leading-tight font-extrabold transition-colors duration-300 ease-out group-hover:text-white sm:text-xl md:text-lg lg:text-2xl xl:text-[36px]">
              {count}
            </span>
          ) : null}
          <span
            className={cn(
              "font-manrope leading-tight font-medium text-[#242424] transition-colors duration-300 ease-out group-hover:text-white",
              count
                ? "mt-0.5 text-[10px] sm:text-[11px] md:text-[10px] lg:text-xs xl:text-base"
                : "text-brand-hero-dark text-[10px] sm:text-[11px] md:text-[10px] lg:text-xs xl:text-base",
            )}
          >
            {line1}
            <br />
            {line2}
          </span>
        </div>
      </div>
    );
  }

  if (variant === "projects") {
    return (
      <div
        className={cn(
          "group hover:bg-brand-action inline-flex cursor-pointer items-center gap-2 rounded-[16px] bg-white px-2.5 py-1.5 whitespace-nowrap shadow-[0px_4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:shadow-[0px_8px_25px_rgba(253,100,15,0.3)] sm:gap-2.5 sm:px-3 sm:py-2 md:gap-1.5 md:px-2 md:py-1.5 lg:gap-2.5 lg:px-3.5 lg:py-2.5 xl:gap-3.5 xl:rounded-[20px] xl:px-5 xl:py-3.5",
          className,
        )}
      >
        <GrowthBarIcon className="text-brand-action size-7 shrink-0 transition-colors duration-300 ease-out group-hover:text-white md:size-5 lg:size-8 xl:size-10" />
        <span className="font-manrope text-brand-hero-dark text-[10px] leading-tight font-medium transition-colors duration-300 ease-out group-hover:text-white sm:text-[11px] md:text-[10px] lg:text-xs xl:text-base">
          {line1}
          <br />
          {line2}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group hover:bg-brand-action inline-flex cursor-pointer items-center gap-2 rounded-[16px] bg-white px-2.5 py-1.5 whitespace-nowrap shadow-[0px_4px_16px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:shadow-[0px_8px_25px_rgba(253,100,15,0.3)] sm:gap-2.5 sm:px-3 sm:py-2 md:gap-1.5 md:px-2 md:py-1.5 lg:gap-2.5 lg:px-3.5 lg:py-2.5 xl:gap-3.5 xl:rounded-[20px] xl:px-5 xl:py-3.5",
        className,
      )}
    >
      <GraduationCapIcon className="text-brand-action size-7 shrink-0 transition-colors duration-300 ease-out group-hover:text-white md:size-5 lg:size-8 xl:size-10" />
      <span className="font-manrope text-brand-hero-dark text-[10px] leading-tight font-medium transition-colors duration-300 ease-out group-hover:text-white sm:text-[11px] md:text-[10px] lg:text-xs xl:text-base">
        {line1}
        <br />
        {line2}
      </span>
    </div>
  );
}
