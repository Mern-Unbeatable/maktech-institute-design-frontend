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
    <Section className={cn("bg-[#FAF8F5] py-14 sm:py-20", className)}>
      <Container>
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FD640F]/10 border border-[#FD640F]/20 text-[#FD640F] text-xs font-bold uppercase tracking-wider mb-4">
            <span className="size-1.5 rounded-full bg-[#FD640F] animate-pulse" />
            {data.badge}
          </div>
          <h2 className="font-manrope text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#121212] tracking-tight">
            {data.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 font-plus-jakarta-sans leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* Big Featured Showcase Card */}
        <div className="relative aspect-[16/9] sm:aspect-[2.1/1] w-full overflow-hidden rounded-[20px] sm:rounded-[26px] shadow-lg border border-neutral-200/80 bg-neutral-900 group">
          <Image
            key={activeMember.id}
            src={activeMember.imageSrc}
            alt={activeMember.imageAlt}
            fill
            sizes="100vw"
            className="object-cover transition-opacity duration-300"
          />

          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          {/* Bottom Overlay Info */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4 flex-wrap z-10 font-plus-jakarta-sans">
            <div>
              <h3 className="font-manrope text-lg sm:text-xl lg:text-2xl font-bold text-white drop-shadow-xs">
                {activeMember.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-200 mt-1 drop-shadow-xs">
                {activeMember.subtitle}
              </p>
            </div>

            <div className="px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white/95 text-xs font-semibold border border-white/20 shadow-sm shrink-0">
              {activeMember.tag}
            </div>
          </div>
        </div>

        {/* Carousel Thumbnail Navigation Row */}
        <div className="mt-6 sm:mt-8 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
          {/* Previous Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            className="size-10 sm:size-11 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 flex items-center justify-center text-neutral-700 shadow-xs transition-colors cursor-pointer"
            aria-label="Previous team member"
          >
            <ChevronLeft className="size-5" />
          </button>

          {/* 5 Thumbnails */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {data.members.map((member, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "relative size-12 sm:size-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-neutral-200",
                    isActive
                      ? "border-[#FD640F] ring-2 ring-[#FD640F]/30 scale-105 shadow-md"
                      : "border-transparent opacity-65 hover:opacity-100 hover:scale-102",
                  )}
                  aria-label={member.title}
                >
                  <Image
                    src={member.thumbnailSrc}
                    alt={member.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={handleNext}
            className="size-10 sm:size-11 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 flex items-center justify-center text-neutral-700 shadow-xs transition-colors cursor-pointer"
            aria-label="Next team member"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </Container>
    </Section>
  );
}

