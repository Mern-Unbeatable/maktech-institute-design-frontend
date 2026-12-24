"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/common/Container";
import { CoursesMegaMenu } from "@/features/courses/components/CoursesMegaMenu";
import {
  MOCK_COURSE_CATEGORIES,
  MOCK_COURSES_BY_CATEGORY,
} from "@/features/courses/mocks/coursesData";
import type { CoursesMegaMenuData } from "@/features/courses/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface NavbarProps {
  className?: string;
  megaMenuData?: CoursesMegaMenuData;
}

const DEFAULT_MEGA_MENU_DATA: CoursesMegaMenuData = {
  categories: MOCK_COURSE_CATEGORIES,
  coursesByCategory: MOCK_COURSES_BY_CATEGORY,
};

/**
 * Figma-matched desktop navigation links: "All Courses" (with full-width mega menu dropdown) and "Store".
 * Only active on desktop (>= lg screens).
 */
export function Navbar({ className, megaMenuData }: NavbarProps) {
  const t = useTranslations("header");
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const data = megaMenuData ?? DEFAULT_MEGA_MENU_DATA;

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 200);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsOpen((prev) => !prev);
  };

  // Close dropdown on Escape key or click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <nav className={cn("flex items-center gap-6", className)} aria-label="Main Navigation">
      {/* "All Courses" Trigger with hover & click full-width mega menu */}
      <div
        ref={triggerRef}
        className="flex items-center gap-1"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Link
          href="/courses?type=free"
          onClick={() => setIsOpen(false)}
          className="font-manrope hover:text-brand-primary focus-visible:ring-brand-action flex cursor-pointer items-center py-1 text-base font-medium text-neutral-900 transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          {t("allCourses")}
        </Link>
        <button
          type="button"
          onClick={handleClick}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-label={t("allCourses")}
          aria-controls="courses-mega-menu"
          className="cursor-pointer p-0.5 text-neutral-900 transition-colors hover:text-brand-primary focus-visible:outline-none"
        >
          <ChevronDown
            className={cn(
              "size-4.5 text-neutral-900 transition-transform duration-300 ease-out",
              isOpen && "text-brand-action rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        {/* Full-Width Edge-to-Edge Submenu Panel (bg-[#FAF8F5]) */}
        <div
          id="courses-mega-menu"
          role="region"
          aria-label="Courses Mega Menu"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={cn(
            "absolute top-full right-0 left-0 z-50 w-full border-b border-neutral-200/80 bg-[#FAF8F5] shadow-[0px_20px_50px_rgba(0,0,0,0.12)] transition-all duration-200 ease-out",
            isOpen
              ? "pointer-events-auto visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0",
          )}
        >
          <Container className="py-6 lg:py-8">
            <CoursesMegaMenu data={data} onItemClick={() => setIsOpen(false)} />
          </Container>
        </div>
      </div>

      <Link
        href="/store"
        className="font-manrope hover:text-brand-primary text-base font-medium text-neutral-900 transition-colors"
      >
        {t("store")}
      </Link>
    </nav>
  );
}
