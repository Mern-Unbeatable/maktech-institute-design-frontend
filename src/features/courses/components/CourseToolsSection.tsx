import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface CourseToolsSectionProps {
  tools?: Array<{ name: string; logo?: string }>;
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

export function CourseToolsSection({ tools, className }: CourseToolsSectionProps) {
  const t = useTranslations("courseDetails");
  const items = tools ?? TOOLS;
  if (items.length === 0) return null;

  return (
    <div className={cn("flex flex-col font-plus-jakarta-sans", className)}>
      <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-neutral-900">
        {t("toolsHeading")}
      </h2>

      <div className="mt-6 flex max-w-full flex-wrap items-center gap-2 sm:gap-3 lg:gap-4">
        {items.map((tool) => (
          <div
            key={tool.name}
            className="flex h-11 w-fit max-w-full shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#F2F0ED] px-3 py-2 shadow-2xs transition-all duration-200 hover:scale-105 hover:bg-[#EAE7E2] sm:h-14 sm:gap-2.5 sm:rounded-[12px] sm:px-5 sm:py-3 lg:h-16"
          >
            <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white shadow-xs sm:size-7 sm:text-xs">
              {tool.name.slice(0, 1)}
            </div>
            <span className="font-manrope text-xs font-bold whitespace-nowrap text-neutral-900 sm:text-sm lg:text-base">
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

