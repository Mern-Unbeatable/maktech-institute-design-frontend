"use client";

import { MailCheck, SlidersHorizontal, UserCheck } from "lucide-react";

import { cn } from "@/lib/utils/cn";

export interface AffiliateStepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  iconName: string;
  className?: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  UserCheck,
  SlidersHorizontal,
  MailCheck,
};

export function AffiliateStepCard({
  stepNumber,
  title,
  description,
  iconName,
  className,
}: AffiliateStepCardProps) {
  const IconComponent = ICON_MAP[iconName] ?? UserCheck;

  return (
    <div
      className={cn(
        "rounded-[16px] sm:rounded-[20px] bg-white p-5 sm:p-6 border border-neutral-200/80 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] transition-all hover:shadow-[0px_6px_25px_rgba(0,0,0,0.04)] font-plus-jakarta-sans flex flex-col justify-between",
        className,
      )}
    >
      {/* Top Row: Icon on left, Step Number on right */}
      <div className="flex items-center justify-between">
        <div
          className="size-10 rounded-[10px] bg-[#FFDBCD] text-[#FD640F] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <IconComponent className="size-5" />
        </div>
        <span className="font-manrope text-base sm:text-lg font-bold text-neutral-300">
          {stepNumber}
        </span>
      </div>

      {/* Content */}
      <div className="mt-4">
        <h3 className="font-manrope text-base sm:text-lg font-bold text-[#1B1C1A] tracking-tight leading-snug">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

