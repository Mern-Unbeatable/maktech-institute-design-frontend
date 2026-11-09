"use client";

import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Code,
  Cpu,
  Home,
  MessageCircleQuestion,
  Palette,
  ShoppingBag,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Container, Section } from "@/components/common";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { NotFoundAnimation } from "./NotFoundAnimation";

export interface NotFoundViewProps {
  className?: string;
}

const POPULAR_TRACKS = [
  {
    key: "webDev",
    category: "web-development",
    icon: Code,
    desc: "React, Next.js, Full-Stack",
  },
  {
    key: "digitalMarketing",
    category: "digital-marketing",
    icon: Briefcase,
    desc: "SEO, Meta Ads, Funnels",
  },
  {
    key: "aiDataScience",
    category: "ai-data-science",
    icon: Cpu,
    desc: "Machine Learning, Python",
  },
  {
    key: "graphicDesign",
    category: "graphic-design",
    icon: Palette,
    desc: "Figma, UI/UX, Photoshop",
  },
] as const;

/**
 * Animated, production-ready 404 page view strictly adhering to MakTech Institute design language.
 *
 * LAYOUT ANATOMY:
 * - Section wrapper with warm brand surface #FAF8F5
 * - Top Badge: 404 • PAGE NOT FOUND
 * - Central Animated Lottie Canvas with MakTech palette & floating radar
 * - Typography: Manrope H1 + Plus Jakarta Sans subtitle
 * - Primary Action Controls: Back to Home + Explore Courses + Store
 * - Popular Tracks Quick Cards Grid (4 columns)
 * - Help/Support Contact banner
 */
export function NotFoundView({ className }: NotFoundViewProps) {
  const t = useTranslations("notFoundPage");

  return (
    <Section
      as="main"
      className={cn(
        "min-h-[calc(100vh-140px)] bg-[#FAF8F5] py-12 sm:py-16 lg:py-20 flex flex-col justify-center",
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

        {/* 4. Action Buttons */}
        <div className="mt-8 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4">
          {/* Primary CTA: Back to Home */}
          <Link
            href="/"
            className="group flex w-full items-center justify-center gap-2 rounded-[10px] bg-brand-action px-6 py-3.5 text-sm font-semibold text-white shadow-hero-cta transition-all duration-200 hover:bg-brand-action-hover hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:outline-none sm:w-auto sm:px-7"
          >
            <Home className="size-4.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>{t("backHome")}</span>
          </Link>

          {/* Secondary CTA: Explore All Courses */}
          <Link
            href="/courses"
            className="group flex w-full items-center justify-center gap-2 rounded-[10px] bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-action hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:outline-none sm:w-auto sm:px-7"
          >
            <BookOpen className="size-4.5 transition-transform duration-200 group-hover:scale-110" />
            <span>{t("exploreCourses")}</span>
          </Link>

          {/* Tertiary CTA: Browse Store */}
          <Link
            href="/store"
            className="group flex w-full items-center justify-center gap-2 rounded-[10px] border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-800 transition-all duration-200 hover:border-brand-action hover:text-brand-action hover:shadow-xs focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:outline-none sm:w-auto sm:px-6"
          >
            <ShoppingBag className="size-4.5 transition-transform duration-200 group-hover:scale-110" />
            <span>{t("visitStore")}</span>
          </Link>
        </div>

        {/* 5. Popular Tracks Quick Links */}
        <div className="mt-12 w-full max-w-4xl border-t border-neutral-200/80 pt-10 sm:mt-16 sm:pt-12">
          <h2 className="font-manrope text-sm font-bold text-neutral-700 sm:text-base">
            {t("popularTracksTitle")}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            {POPULAR_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.category}
                  href={`/courses?category=${track.category}`}
                  className="group flex items-center justify-between gap-3 rounded-[12px] border border-neutral-200/90 bg-white p-3.5 text-left transition-all duration-200 hover:border-brand-action hover:shadow-md sm:p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-[8px] border border-brand-action/20 bg-brand-action/10 text-brand-action transition-colors duration-200 group-hover:bg-brand-action group-hover:text-white">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-manrope text-sm font-bold text-neutral-900 group-hover:text-brand-action transition-colors">
                        {t(`categories.${track.key}`)}
                      </h3>
                      <p className="font-plus-jakarta-sans text-xs text-neutral-500">
                        {track.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-action" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* 6. Support Assistance Link */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-neutral-500 sm:mt-10 sm:text-sm">
          <MessageCircleQuestion className="size-4 text-brand-action shrink-0" />
          <span>{t("helpPrompt")}</span>
          <Link
            href="/contact"
            className="font-semibold text-brand-action hover:underline underline-offset-2"
          >
            {t("contactSupport")}
          </Link>
        </div>
      </Container>
    </Section>
  );
}
