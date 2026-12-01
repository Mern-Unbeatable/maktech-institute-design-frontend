"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import type { FormEvent } from "react";

import { cn } from "@/lib/utils/cn";

export interface SearchBarProps {
  className?: string;
  onSearch?: (query: string) => void;
}

/**
 * Figma-matched SearchBar component.
 * Pill container with Search icon and Plus Jakarta Sans placeholder.
 */
export function SearchBar({ className, onSearch }: SearchBarProps) {
  const t = useTranslations("header");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("q") as string;
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={cn(
        "border-brand-border bg-brand-surface focus-within:ring-brand-primary flex w-full max-w-[726px] items-center gap-2 overflow-hidden rounded-full border px-3 py-1.5 transition-shadow focus-within:ring-1 sm:gap-2.5 sm:px-4 sm:py-2 md:py-2.5",
        className,
      )}
    >
      <Search className="text-brand-primary size-4 shrink-0 sm:size-5" aria-hidden="true" />
      <input
        type="search"
        name="q"
        placeholder={t("searchPlaceholder")}
        className="font-plus-jakarta-sans text-brand-primary placeholder:text-brand-primary/80 w-full min-w-0 truncate bg-transparent text-xs font-normal placeholder:truncate focus:outline-none sm:text-sm md:text-base"
      />
    </form>
  );
}
