"use client";

import { ChevronRight, Menu, ShoppingCart, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/features/cart";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface MobileMenuProps {
  className?: string;
}

/**
 * Modern, accessible slide-over drawer menu for mobile viewports (<1024px).
 * Features smooth hardware-accelerated slide-in/out transitions, backdrop blur,
 * touch-friendly navigation tiles, and body scroll locking.
 */
export function MobileMenu({ className }: MobileMenuProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();
  const t = useTranslations("header");
  const tLang = useTranslations("language");

  const openDrawer = () => {
    setIsMounted(true);
    // Double rAF ensures DOM paint before transition begins
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsOpen(true);
      });
    });
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setTimeout(() => {
      setIsMounted(false);
    }, 300);
  };

  // Lock body scroll and handle Escape key when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") closeDrawer();
      };
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  return (
    <div className={cn("lg:hidden", className)}>
      {/* Hamburger Trigger Button */}
      <button
        type="button"
        onClick={openDrawer}
        aria-expanded={isOpen}
        aria-label={t("menu")}
        className="border-brand-border bg-brand-surface text-brand-primary hover:bg-brand-surface/90 focus-visible:ring-brand-primary inline-flex size-9 cursor-pointer items-center justify-center rounded-sm border transition-colors focus-visible:ring-2 focus-visible:outline-none sm:size-10"
      >
        <Menu className="size-4.5 sm:size-5" aria-hidden="true" />
      </button>

      {/* Slide-over Drawer & Backdrop with Smooth Transitions */}
      {isMounted && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dimmed Backdrop with Fade Transition */}
          <div
            onClick={closeDrawer}
            aria-hidden="true"
            className={cn(
              "fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ease-in-out",
              isOpen ? "opacity-100" : "opacity-0",
            )}
          />

          {/* Drawer Panel with Slide Transition */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className={cn(
              "border-brand-border-header bg-brand-header relative z-10 flex h-full w-[85%] max-w-[340px] flex-col justify-between border-l p-6 shadow-2xl transition-transform duration-300 ease-out will-change-transform",
              isOpen ? "translate-x-0" : "translate-x-full",
            )}
          >
            {/* Top Header Row inside Drawer */}
            <div className="flex flex-col gap-6">
              <div className="border-brand-border/60 flex items-center justify-between border-b pb-4">
                <Link
                  href="/"
                  onClick={closeDrawer}
                  className="inline-flex"
                  aria-label="MAKTECH Institute"
                >
                  <BrandLogo className="h-10 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label={t("close")}
                  className="border-brand-border bg-brand-surface text-brand-primary hover:bg-brand-surface/90 focus-visible:ring-brand-primary inline-flex size-9 cursor-pointer items-center justify-center rounded-sm border transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Items */}
              <nav className="flex flex-col gap-2" aria-label="Mobile Navigation Links">
                <Link
                  href="/courses"
                  onClick={closeDrawer}
                  className="hover:bg-brand-surface/80 text-brand-primary font-manrope flex items-center justify-between rounded-md p-3 text-base font-medium transition-colors"
                >
                  <span>{t("allCourses")}</span>
                  <ChevronRight className="text-brand-primary/60 size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/store"
                  onClick={closeDrawer}
                  className="hover:bg-brand-surface/80 text-brand-primary font-manrope flex items-center justify-between rounded-md p-3 text-base font-medium transition-colors"
                >
                  <span>{t("store")}</span>
                  <ChevronRight className="text-brand-primary/60 size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/cart"
                  onClick={closeDrawer}
                  className="hover:bg-brand-surface/80 text-brand-primary font-manrope flex items-center justify-between rounded-md p-3 text-base font-medium transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="size-5" aria-hidden="true" />
                    <span>{t("cart")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isMounted && itemCount > 0 && (
                      <span className="rounded-full bg-[#FD640F] px-2 py-0.5 text-xs font-bold text-white shadow-xs">
                        {itemCount}
                      </span>
                    )}
                    <ChevronRight className="text-brand-primary/60 size-4" aria-hidden="true" />
                  </div>
                </Link>
              </nav>

              {/* Language Preferences Row */}
              <div className="border-brand-border/60 border-t pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-brand-primary/80 font-sans text-sm font-medium">
                    {tLang("label")}
                  </span>
                  <LanguageSwitcher variant="pill" />
                </div>
              </div>
            </div>

            {/* Bottom Auth Action Buttons */}
            <div className="border-brand-border/60 flex flex-col gap-3 border-t pt-6">
              <Link href="/login" onClick={closeDrawer} className="w-full">
                <Button variant="outline" className="w-full justify-center text-base font-semibold">
                  {t("login")}
                </Button>
              </Link>
              <Link href="/signup" onClick={closeDrawer} className="w-full">
                <Button
                  variant="primary"
                  className="shadow-cta w-full justify-center text-base font-semibold"
                >
                  {t("signUp")}
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
