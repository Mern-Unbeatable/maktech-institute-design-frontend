"use client";

import { Award, Globe, Users, Zap } from "lucide-react";

import { cn } from "@/lib/utils/cn";

export interface InstructorBenefitCardProps {
  title: string;
  description: string;
  iconName: string;
  className?: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Award,
  Zap,
  Users,
};

export function InstructorBenefitCard({
  title,
  description,
  iconName,
  className,
}: InstructorBenefitCardProps) {
  const IconComponent = ICON_MAP[iconName] ?? Globe;

  return (
    <div
      className={cn(
        "rounded-[16px] bg-white p-4 sm:p-5 border border-neutral-200/80 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] transition-all hover:shadow-[0px_6px_25px_rgba(0,0,0,0.04)] font-plus-jakarta-sans flex flex-col justify-between",
        className,
      )}
    >
      <div>
        {/* Top-Left Icon Container */}
        <div
          className="size-8 rounded-[8px] bg-[#FFDBCD] text-[#FD640F] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <IconComponent className="size-4 text-[#FD640F]" />
        </div>

        {/* Title */}
        <h3 className="font-manrope text-sm sm:text-base font-bold text-[#1B1C1A] tracking-tight mt-3 leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

