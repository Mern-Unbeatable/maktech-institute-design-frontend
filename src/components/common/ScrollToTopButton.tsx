"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface ScrollToTopButtonProps {
  /** Distance in pixels from top before button appears (defaults to 300) */
  threshold?: number;
  className?: string;
}

/**
 * Universal Floating Scroll-to-Top Button.
 * Automatically appears at the bottom-right corner when the user scrolls down towards the footer on any page.
 */
export function ScrollToTopButton({
  threshold = 300,
  className,
}: ScrollToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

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
      aria-label="Scroll back to top"
      title="Back to Top"
      className={cn(
        "fixed bottom-6 right-6 z-40 flex size-11 sm:size-12 items-center justify-center rounded-full bg-[#121212]/90 border border-white/15 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:bg-[#FD640F] hover:border-[#FD640F] hover:shadow-[0_8px_20px_rgba(253,100,15,0.4)] active:scale-95 group cursor-pointer",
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

