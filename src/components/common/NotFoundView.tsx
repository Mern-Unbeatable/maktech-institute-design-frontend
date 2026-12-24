"use client";

import {
  BookOpen,
  Home,
  MessageCircleQuestion,
  ShoppingBag,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Container, Section } from "@/components/common";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { NotFoundAnimation } from "./NotFoundAnimation";

export interface NotFoundViewProps {
  className?: string;
}

/**
 * Animated, clean 404 page view strictly adhering to MakTech Institute design language.
 *
 * LAYOUT ANATOMY:
 * - Section wrapper with warm brand surface #FAF8F5
 * - Top Badge: 404 • PAGE NOT FOUND
 * - Central Animated Lottie Canvas with MakTech palette & floating radar
 * - Typography: Manrope H1 + Plus Jakarta Sans subtitle
 * - Primary Action Controls (Client-side SPA transitions): Back to Home + Explore Courses + Store
 * - Support assistance prompt
 */
export function NotFoundView({ className }: NotFoundViewProps) {
  const t = useTranslations("notFoundPage");
  const router = useRouter();

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    router.push(href);
  };

  return (
    <Section
      as="main"
      className={cn(
        "min-h-screen flex-1 bg-[#FAF8F5] py-12 sm:py-16 lg:py-18 flex flex-col justify-center items-center",
        className,
      )}
    >
      <Container className="flex flex-col items-center text-center">
        {/* 1. Pill Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-action/30 bg-brand-action/10 px-4 py-1 text-xs font-bold tracking-wider text-brand-action uppercase sm:text-sm">
          <span className="size-2 rounded-full bg-brand-action animate-pulse" />
          <span>{t("badge")}</span>
        </div>

        {/* 2. Central Animated Lottie Illustration */}
        <NotFoundAnimation />

        {/* 3. Text Content */}
        <div className="mt-4 max-w-2xl sm:mt-6">
          <h1 className="font-manrope text-2xl font-extrabold text-neutral-900 sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
          <p className="font-plus-jakarta-sans mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base lg:text-lg">
            {t("description")}
          </p>
        </div>

        {/* 4. Action Buttons (Client-side SPA navigation) */}
        <div className="mt-8 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4">
          {/* Primary CTA: Back to Home */}
          <Link
            href="/"
            onClick={(e) => handleNavigate(e, "/")}
            className="group flex w-full items-center justify-center gap-2 rounded-[10px] bg-brand-action px-6 py-3.5 text-sm font-semibold text-white shadow-hero-cta transition-all duration-200 hover:bg-brand-action-hover hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:outline-none sm:w-auto sm:px-7"
          >
            <Home className="size-4.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>{t("backHome")}</span>
          </Link>

          {/* Secondary CTA: Explore All Courses */}
          <Link
            href="/courses"
            onClick={(e) => handleNavigate(e, "/courses")}
            className="group flex w-full items-center justify-center gap-2 rounded-[10px] bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-action hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:outline-none sm:w-auto sm:px-7"
          >
            <BookOpen className="size-4.5 transition-transform duration-200 group-hover:scale-110" />
            <span>{t("exploreCourses")}</span>
          </Link>

          {/* Tertiary CTA: Browse Store */}
          <Link
            href="/store"
            onClick={(e) => handleNavigate(e, "/store")}
            className="group flex w-full items-center justify-center gap-2 rounded-[10px] border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-800 transition-all duration-200 hover:border-brand-action hover:text-brand-action hover:shadow-xs focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:outline-none sm:w-auto sm:px-6"
          >
            <ShoppingBag className="size-4.5 transition-transform duration-200 group-hover:scale-110" />
            <span>{t("visitStore")}</span>
          </Link>
        </div>

        {/* 5. Support Assistance Link */}
        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-neutral-500 sm:mt-12 sm:text-sm">
          <MessageCircleQuestion className="size-4 text-brand-action shrink-0" />
          <span>{t("helpPrompt")}</span>
          <Link
            href="/contact"
            onClick={(e) => handleNavigate(e, "/contact")}
            className="font-semibold text-brand-action hover:underline underline-offset-2"
          >
            {t("contactSupport")}
          </Link>
        </div>
      </Container>
    </Section>
  );
}
