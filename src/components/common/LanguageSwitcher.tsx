"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, useTransition } from "react";

import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils/cn";

export interface LanguageSwitcherProps {
  variant?: "default" | "pill";
  className?: string;
}

const LANGUAGE_LABELS: Record<string, string> = {
  en: "English",
  bn: "বাংলা",
};

function setLocaleCookie(locale: string) {
  if (typeof document !== "undefined") {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  }
}

/**
 * Accessible dropdown language switcher that toggles language via NEXT_LOCALE cookie
 * without changing or prefixing the current URL.
 */
export function LanguageSwitcher({ variant = "default", className }: LanguageSwitcherProps) {
  const currentLocale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("language");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelectLocale = (nextLocale: string) => {
    setIsOpen(false);
    if (nextLocale === currentLocale) return;

    // Set cookie so Next.js middleware serves this locale
    setLocaleCookie(nextLocale);

    // Refresh the current route without any URL change
    startTransition(() => {
      router.refresh();
    });
  };

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (variant === "pill") {
    const currentLabel = LANGUAGE_LABELS[currentLocale] ?? currentLocale;

    return (
      <div ref={containerRef} className={cn("relative inline-block text-left", className)}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={t("label")}
          className="border-brand-border bg-brand-surface text-brand-primary hover:bg-brand-surface/90 focus-visible:ring-brand-primary inline-flex h-11 cursor-pointer items-center gap-2 rounded-sm border px-3 font-sans text-base font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          <Globe className="text-brand-primary size-5 shrink-0" aria-hidden="true" />
          <span>{currentLabel}</span>
          <ChevronDown
            className={cn(
              "text-brand-primary size-4 shrink-0 transition-transform duration-200",
              isOpen && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div
            role="listbox"
            aria-label={t("label")}
            className="border-brand-border bg-brand-surface absolute top-full right-0 left-0 z-50 mt-1 w-full overflow-hidden rounded-sm border shadow-md"
          >
            {routing.locales.map((locale) => {
              const isActive = locale === currentLocale;
              const label = LANGUAGE_LABELS[locale] ?? t(locale);

              return (
                <button
                  key={locale}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  disabled={isPending}
                  onClick={() => handleSelectLocale(locale)}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left font-sans text-sm font-medium transition-colors",
                    isActive
                      ? "bg-brand-border/40 text-brand-primary font-semibold"
                      : "text-brand-primary hover:bg-brand-border/20",
                  )}
                >
                  <span>{label}</span>
                  {isActive && (
                    <Check className="text-brand-primary size-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <nav aria-label={t("label")} data-component="LanguageSwitcher" className={className}>
      <span>{t("label")}: </span>
      {routing.locales.map((locale) => {
        const isActive = locale === currentLocale;
        return (
          <span key={locale}>
            {isActive ? (
              <strong aria-current="true">{t(locale)}</strong>
            ) : (
              <button
                type="button"
                disabled={isPending}
                onClick={() => handleSelectLocale(locale)}
                className="cursor-pointer underline"
              >
                {t(locale)}
              </button>
            )}{" "}
          </span>
        );
      })}
    </nav>
  );
}
