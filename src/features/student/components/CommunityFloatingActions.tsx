"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface CommunityFloatingActionsProps {
  /** Anchor element used to resolve a nested scroll container (if any) */
  anchorId?: string;
  /** Pixel scroll offset before the button appears */
  threshold?: number;
  className?: string;
}

function getScrollParent(node: HTMLElement | null): HTMLElement | null {
  let current = node?.parentElement ?? null;
  while (current) {
    const style = window.getComputedStyle(current);
    const overflowY = style.overflowY;
    const canScroll =
      (overflowY === "auto" || overflowY === "scroll") &&
      current.scrollHeight > current.clientHeight + 1;
    if (canScroll) {
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

function readScrollTop(el: HTMLElement | null): number {
  const fromEl = el?.scrollTop ?? 0;
  const fromWindow =
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;
  return Math.max(fromEl, fromWindow);
}

/**
 * Community feed scroll-to-top FAB for infinite-scroll pages.
 * Listens to both window and the nearest scrolling ancestor (dashboard `main`).
 */
export function CommunityFloatingActions({
  anchorId = "community-feed",
  threshold = 200,
  className,
}: CommunityFloatingActionsProps) {
  const t = useTranslations("studentLearning.community");
  const [isVisible, setIsVisible] = useState(false);
  const [scrollEl, setScrollEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const anchor = document.getElementById(anchorId);
    const el = getScrollParent(anchor);
    setScrollEl(el);

    const update = () => {
      setIsVisible(readScrollTop(el) > threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    el?.addEventListener("scroll", update, { passive: true });
    // Recheck after layout settles (images/fonts)
    const raf = window.requestAnimationFrame(update);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      el?.removeEventListener("scroll", update);
    };
  }, [anchorId, threshold]);

  const handleScrollToTop = () => {
    scrollEl?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={t("scrollToTop")}
      title={t("scrollToTop")}
      className={cn(
        "fixed bottom-6 right-5 z-50 flex size-11 sm:size-12 items-center justify-center rounded-full bg-[#121212]/90 border border-white/15 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:bg-[#FD640F] hover:border-[#FD640F] hover:shadow-[0_8px_20px_rgba(253,100,15,0.4)] active:scale-95 group cursor-pointer sm:bottom-8 sm:right-8",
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

export default CommunityFloatingActions;
