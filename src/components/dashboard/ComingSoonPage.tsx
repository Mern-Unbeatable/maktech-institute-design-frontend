"use client";

import { Construction } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface ComingSoonPageProps {
  /** Page title shown in the heading (e.g. "Chat", "Earnings") */
  title: string;
  /** Optional short description override */
  description?: string;
  className?: string;
}

/**
 * Shared placeholder for dashboard pages gated by `dashboardFeatureFlags`.
 * Keep real page code in place; return this when the flag is `false`.
 */
export function ComingSoonPage({ title, description, className }: ComingSoonPageProps) {
  const t = useTranslations("common.comingSoon");

  return (
    <div
      className={cn(
        "flex w-full min-h-[60vh] flex-col items-center justify-center gap-4 rounded-[20px] border border-dashed border-neutral-300 bg-white p-8 text-center shadow-[0px_4px_25px_rgba(0,0,0,0.03)]",
        className,
      )}
    >
      <div className="flex size-14 items-center justify-center rounded-[14px] bg-[#FFF3EB] text-[#FD640F]">
        <Construction className="size-7" aria-hidden="true" />
      </div>
      <div className="flex max-w-md flex-col gap-1.5">
        <p className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[1.2px] text-[#FD640F]">
          {t("badge")}
        </p>
        <h1 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
          {t("title", { page: title })}
        </h1>
        <p className="font-plus-jakarta-sans text-xs text-[#6D6F78] sm:text-sm">
          {description ?? t("description")}
        </p>
      </div>
    </div>
  );
}

export default ComingSoonPage;
