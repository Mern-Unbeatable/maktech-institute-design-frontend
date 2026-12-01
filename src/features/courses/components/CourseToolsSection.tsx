import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface CourseToolsSectionProps {
  className?: string;
}

const TOOLS = [
  {
    name: "Meta",
    badge: "Meta",
    color: "from-blue-600 to-blue-500",
  },
  {
    name: "Google Ads",
    badge: "Google Ads",
    color: "from-amber-500 to-yellow-500",
  },
  {
    name: "ChatGPT",
    badge: "ChatGPT",
    color: "from-emerald-600 to-teal-500",
  },
  {
    name: "Google Analytics",
    badge: "Google Analytics",
    color: "from-orange-500 to-amber-600",
  },
  {
    name: "OpenAI",
    badge: "OpenAI",
    color: "from-neutral-800 to-neutral-700",
  },
];

export function CourseToolsSection({ className }: CourseToolsSectionProps) {
  const t = useTranslations("courseDetails");

  return (
    <div className={cn("flex flex-col font-plus-jakarta-sans", className)}>
      <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-neutral-900">
        {t("toolsHeading")}
      </h2>

      <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
        {TOOLS.map((tool) => (
          <div
            key={tool.name}
            className="flex h-14 sm:h-16 min-w-[120px] sm:min-w-[140px] items-center justify-center gap-2.5 rounded-[12px] bg-[#F2F0ED] px-5 py-3 shadow-2xs transition-all duration-200 hover:scale-105 hover:bg-[#EAE7E2]"
          >
            <div className="flex size-7 items-center justify-center rounded-full bg-neutral-900 text-xs font-bold text-white shadow-xs">
              {tool.name.slice(0, 1)}
            </div>
            <span className="font-manrope text-sm sm:text-base font-bold text-neutral-900">
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

