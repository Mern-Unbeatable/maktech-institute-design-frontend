"use client";

import { Award, Headphones, Infinity as InfinityIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface CartTrustBannerProps {
  className?: string;
}

/**
 * Trust & student benefits banner translated directly from Figma specification:
 * - Background: "#F5F3F0", rounded-[16px], padding 16px
 * - 3 equal columns:
 *   1. Lifetime Portal Access - Review lectures & code anytime
 *   2. Verified Certification - Industry accredited credentials
 *   3. Dedicated Mentorship - Direct slack & office hours
 * - Each item has a 40x40 white rounded icon box with subtle shadow and brand orange icon
 */
export function CartTrustBanner({ className }: CartTrustBannerProps) {
  const t = useTranslations("cart.trust");

  const trustItems = [
    {
      icon: InfinityIcon,
      title: t("accessTitle"),
      description: t("accessDesc"),
    },
    {
      icon: Award,
      title: t("certTitle"),
      description: t("certDesc"),
    },
    {
      icon: Headphones,
      title: t("mentorTitle"),
      description: t("mentorDesc"),
    },
  ];

  return (
    <div
      className={cn(
        "rounded-[16px] bg-[#F5F3F0] p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sm:gap-6",
        className,
      )}
    >
      {trustItems.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <div
            key={index}
            className="flex-1 flex items-center gap-3 sm:gap-3.5"
          >
            {/* White Icon Box */}
            <div className="size-10 shrink-0 rounded-[12px] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-center">
              <IconComponent className="size-5 text-[#FE6510]" aria-hidden="true" />
            </div>

            {/* Text Information */}
            <div className="flex flex-col">
              <h4 className="font-plus-jakarta-sans text-xs font-bold text-[#1B1C1A] leading-4">
                {item.title}
              </h4>
              <p className="font-plus-jakarta-sans text-xs sm:text-[13px] font-normal text-[#444748] leading-5">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

