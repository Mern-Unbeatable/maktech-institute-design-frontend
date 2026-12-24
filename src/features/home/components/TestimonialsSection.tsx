"use client";

import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { MOCK_TESTIMONIALS } from "../mocks/testimonialsData";
import type { TestimonialDto } from "../types/testimonials";
import { TestimonialCard } from "./TestimonialCard";

export interface TestimonialsSectionProps {
  id?: string;
  testimonials?: TestimonialDto[];
  className?: string;
}

/**
 * Testimonials Section — horizontal carousel on dark luxury surface.
 *
 * LAYOUT:
 * - Surface: #0F0E13 with ambient orange glow orbs
 * - Header: centered eyebrow + title
 * - Carousel: 1 / 2 / 3 cards visible (mobile / tablet / desktop)
 * - Autoplay: advances one card every 8s via GSAP ease, loops, pauses on hover/focus
 * - Controls: prev/next circular buttons + progress dots
 */
const AUTOPLAY_MS = 8000;
const SCROLL_DURATION = 1.35;

export function TestimonialsSection({
  id = "testimonials-section",
  testimonials = MOCK_TESTIMONIALS,
  className,
}: TestimonialsSectionProps) {
  const t = useTranslations("testimonials");
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const maxIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const firstCard = track.querySelector<HTMLElement>("[data-testimonial-card]");
    const gap = 20;
    return (firstCard?.offsetWidth ?? track.clientWidth * 0.85) + gap;
  }, []);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const step = getStep();
    if (step <= 0) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const last = Math.max(0, Math.round(maxScroll / step));
    const nextIndex = Math.min(last, Math.round(track.scrollLeft / step));

    maxIndexRef.current = last;
    activeIndexRef.current = nextIndex;
    setMaxIndex(last);
    setActiveIndex(nextIndex);
  }, [getStep]);

  const animateTo = useCallback(
    (left: number) => {
      const track = trackRef.current;
      if (!track) return;

      gsap.killTweensOf(track);
      gsap.to(track, {
        scrollLeft: left,
        duration: SCROLL_DURATION,
        ease: "power2.inOut",
        overwrite: true,
        onUpdate: updateScrollState,
        onComplete: updateScrollState,
      });
    },
    [updateScrollState],
  );

  const goToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;

      const last = maxIndexRef.current;
      const clamped = ((index % (last + 1)) + (last + 1)) % (last + 1);
      const step = getStep();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const left = Math.min(maxScroll, clamped * step);

      animateTo(left);
    },
    [animateTo, getStep],
  );

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;

      const step = getStep();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      let nextLeft = track.scrollLeft + direction * step;

      if (direction === 1 && nextLeft >= maxScroll - 4) {
        nextLeft = 0;
      } else if (direction === -1 && nextLeft <= 4) {
        nextLeft = maxScroll;
      } else {
        nextLeft = Math.max(0, Math.min(maxScroll, nextLeft));
      }

      animateTo(nextLeft);
    },
    [animateTo, getStep],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      gsap.killTweensOf(track);
    };
  }, [testimonials, updateScrollState]);

  // Autoplay — one card at a time, slower interval, GSAP easing
  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      const next = activeIndexRef.current + 1;
      goToIndex(next > maxIndexRef.current ? 0 : next);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [goToIndex, isPaused, maxIndex]);

  const dotCount = Math.max(1, maxIndex + 1);

  return (
    <Section
      id={id}
      as="section"
      className={cn("relative overflow-hidden bg-[#0F0E13] py-20", className)}
    >
      {/* Ambient Background Glow Orbs */}
      <div
        className="pointer-events-none absolute -top-36 -left-48 size-96 rounded-full bg-[#f97316]/40 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-48 -bottom-36 size-96 rounded-full bg-[#f97316]/40 blur-[150px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Header */}
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
          <span className="font-plus-jakarta-sans text-lg font-normal tracking-[2.4px] text-[#D8D8D8] uppercase sm:text-xl">
            {t("eyebrow")}
          </span>
          <h2 className="font-manrope text-3xl leading-tight font-semibold tracking-tight text-white capitalize sm:text-4xl lg:text-[40px] lg:leading-[48px]">
            {t("title")}
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="relative mt-12 sm:mt-14"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label={t("carouselAria")}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                data-testimonial-card
                className="w-[min(100%,320px)] shrink-0 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <TestimonialCard
                  testimonial={testimonial}
                  className="h-full min-h-[200px]"
                />
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4 sm:mt-10 sm:gap-5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={t("prevAria")}
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-brand-action/50 hover:bg-brand-action hover:text-white sm:size-12"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label={t("carouselAria")}>
              {Array.from({ length: dotCount }).map((_, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`dot-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${index + 1} / ${dotCount}`}
                    onClick={() => goToIndex(index)}
                    className={cn(
                      "h-2 cursor-pointer rounded-full transition-all",
                      isActive
                        ? "w-6 bg-brand-action"
                        : "w-2 bg-white/30 hover:bg-white/50",
                    )}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={t("nextAria")}
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-brand-action/50 hover:bg-brand-action hover:text-white sm:size-12"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
