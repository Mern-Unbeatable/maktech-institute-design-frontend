"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface ScrollToTopButtonProps {
  /**
   * `scroll` — show after scrolling past `threshold` px (default).
   * `footer` — show only when the site footer intersects the viewport.
   */
  visibilityMode?: "scroll" | "footer";
  /** Used when `visibilityMode="scroll"`. */
  threshold?: number;
  /** CSS selector for footer when `visibilityMode="footer"`. */
  footerSelector?: string;
  className?: string;
}

/**
 * Universal Floating Scroll-to-Top Button.
 * LAYOUT: Fixed circular dark FAB; visibility by scroll threshold or footer intersection.
 */
export function ScrollToTopButton({
  visibilityMode = "scroll",
  threshold = 300,
  footerSelector = "#site-footer",
  className,
}: ScrollToTopButtonProps) {
  const t = useTranslations("floatingActions");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (visibilityMode === "scroll") {
      const handleScroll = () => {
        setIsVisible(window.scrollY > threshold);
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }

    const footer = document.querySelector(footerSelector);
    if (!footer) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisible(entry.isIntersecting);
      },
      { root: null, threshold: 0.05 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, [visibilityMode, threshold, footerSelector]);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={t("scrollToTop")}
      title={t("scrollToTop")}
      className={cn(
        "flex size-11 sm:size-12 items-center justify-center rounded-full bg-[#121212]/90 border border-white/15 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:bg-[#FD640F] hover:border-[#FD640F] hover:shadow-[0_8px_20px_rgba(253,100,15,0.4)] active:scale-95 group cursor-pointer",
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-6 opacity-0 pointer-events-none",
        className,
      )}
    >
      <ArrowUp className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
