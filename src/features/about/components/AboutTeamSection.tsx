"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { AboutTeamDataDto } from "../types";

export interface AboutTeamSectionProps {
  data: AboutTeamDataDto;
  className?: string;
}

/**
 * About Team Section
 *
 * Translated directly from Figma design export:
 * - Section Header:
 *   - Eyebrow: "OUR TEAM" in #A73300, 700 bold, tracking-[1.65px]
 *   - Title: "The People Behind MakTech Institute." in #1A1C1A, Manrope 700, 60px / leading 72px
 *   - Subtitle: Plus Jakarta Sans, 22.5px / leading 36px, #5A4139
 * - Featured 16:9 Showcase Card (1536 x 864):
 *   - Rounded 36px (`rounded-[20px] sm:rounded-[28px] lg:rounded-[36px]`)
 *   - Custom ambient dual-layer shadow: `shadow-[0px_12px_15px_-9px_rgba(0,0,0,0.10),0px_30px_37.5px_-7.5px_rgba(0,0,0,0.10)]`
 *   - Linear gradient overlay from bottom rgba(47, 49, 47, 0.80) to transparent
 *   - Bottom overlay info: Title (30px Manrope 600), Subtitle (19.5px #E3E2E0), Right glass pill badge (18px white, blur 9px, bg white/30)
 * - Carousel Controls & Thumbnails:
 *   - 60px circular arrow buttons (#E9E8E5, text #1A1C1A)
 *   - Centered thumbnails (rounded 24px):
 *     - Active thumbnail: 126x126, border-2 border-[#A73300], orange ambient glow shadow
 *     - Inactive thumbnails: 120x120, 70% opacity, hover to 100%
 */
export function AboutTeamSection({ data, className }: AboutTeamSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeMember = data.members[activeIndex] ?? data.members[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? data.members.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === data.members.length - 1 ? 0 : prev + 1));
  };

  if (!activeMember) return null;

  return (
    <Section className={cn("bg-[#FAF8F5] py-14 sm:py-20 lg:py-24", className)}>
      <Container>
        {/* Section Header */}
        <div className="mx-auto max-w-4xl text-center mb-8 sm:mb-12 lg:mb-14">
          <div className="text-center text-[#A73300] text-sm sm:text-[16.5px] font-bold font-plus-jakarta-sans uppercase tracking-[1.65px] leading-snug mb-2 sm:mb-3">
            {data.badge}
          </div>
          <h2 className="font-manrope text-2xl sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[60px] font-bold text-[#1A1C1A] leading-[1.18] tracking-tight">
            {data.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg lg:text-[22.5px] text-[#5A4139] font-plus-jakarta-sans leading-relaxed lg:leading-[36px] max-w-4xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        {/* Big Featured Showcase Card (1536 x 864 = 16:9) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] sm:rounded-[28px] lg:rounded-[36px] bg-[#EFEEEB] shadow-[0px_12px_15px_-9px_rgba(0,0,0,0.10),0px_30px_37.5px_-7.5px_rgba(0,0,0,0.10)] group">
          {/*
            Ambient blurred backdrop. The photo itself is shown with
            object-contain (below), so any photo that is not exactly 16:9
            keeps its full frame and the leftover space is filled by this
            blurred copy instead of the photo being cropped.
          */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              key={`bg-${activeMember.id}`}
              src={activeMember.imageSrc}
              alt=""
              fill
              sizes="(max-width: 1536px) 100vw, 1536px"
              className="object-cover blur-2xl scale-110 opacity-90 brightness-75 transition-all duration-500"
              aria-hidden="true"
            />
          </div>

          <Image
            key={activeMember.id}
            src={activeMember.imageSrc}
            alt={activeMember.imageAlt}
            fill
            sizes="(max-width: 1536px) 100vw, 1536px"
            className="object-contain object-center transition-opacity duration-300"
            priority={false}
          />

          {/* Gradient Overlay for Text Readability: rgba(47, 49, 47, 0.80) to transparent */}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(47,49,47,0.85)] via-[rgba(47,49,47,0.30)] via-50% to-transparent pointer-events-none" />

          {/* Bottom Overlay Info (in Figma: left: 36, top: 756) */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 lg:bottom-9 lg:left-9 lg:right-9 flex items-end justify-between gap-4 flex-wrap z-10 font-plus-jakarta-sans">
            <div className="max-w-3xl">
              <h3 className="font-manrope text-base sm:text-xl md:text-2xl lg:text-[30px] font-semibold text-white leading-tight drop-shadow-xs">
                {activeMember.title}
              </h3>
              <p className="text-xs sm:text-sm md:text-base lg:text-[19.5px] text-[#E3E2E0] mt-1 sm:mt-1.5 leading-snug tracking-[0.19px] drop-shadow-xs">
                {activeMember.subtitle}
              </p>
            </div>

            <div className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-white/30 backdrop-blur-[9px] text-white font-plus-jakarta-sans font-semibold text-xs sm:text-sm lg:text-[18px] border border-white/20 tracking-[0.54px] whitespace-nowrap shadow-sm shrink-0">
              {activeMember.tag}
            </div>
          </div>
        </div>

        {/* Carousel Thumbnail Navigation Row */}
        <div className="mt-8 sm:mt-10 lg:mt-12 flex items-center justify-center gap-3 sm:gap-4 md:gap-5">
          {/* Previous Arrow Button: 60px circle (#E9E8E5) */}
          <button
            type="button"
            onClick={handlePrev}
            className="size-10 sm:size-12 md:size-[60px] rounded-full bg-[#E9E8E5] hover:bg-[#DDDCD8] flex items-center justify-center text-[#1A1C1A] transition-colors cursor-pointer shrink-0"
            aria-label="Previous team member"
          >
            <ChevronLeft className="size-5 sm:size-6" />
          </button>

          {/* Centered Thumbnails List */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 md:gap-3.5 overflow-x-auto py-2 px-1 scrollbar-none">
            {data.members.map((member, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "relative overflow-hidden transition-all duration-300 cursor-pointer shrink-0 rounded-[16px] sm:rounded-[20px] lg:rounded-[24px]",
                    isActive
                      ? "size-14 sm:size-20 md:size-24 lg:size-[126px] opacity-100 ring-3 ring-[#A73300] shadow-[0px_3px_6px_-3px_rgba(167,51,0,0.25),0px_6px_9px_-1.5px_rgba(167,51,0,0.25)] scale-105 z-10"
                      : "size-13 sm:size-18 md:size-22 lg:size-[120px] opacity-70 hover:opacity-100 hover:scale-102 bg-neutral-200",
                  )}
                  aria-label={member.title}
                >
                  <Image
                    src={member.thumbnailSrc}
                    alt={member.title}
                    fill
                    sizes="(max-width: 1024px) 96px, 126px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>

          {/* Next Arrow Button: 60px circle (#E9E8E5) */}
          <button
            type="button"
            onClick={handleNext}
            className="size-10 sm:size-12 md:size-[60px] rounded-full bg-[#E9E8E5] hover:bg-[#DDDCD8] flex items-center justify-center text-[#1A1C1A] transition-colors cursor-pointer shrink-0"
            aria-label="Next team member"
          >
            <ChevronRight className="size-5 sm:size-6" />
          </button>
        </div>
      </Container>
    </Section>
  );
}