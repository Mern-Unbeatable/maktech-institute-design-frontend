"use client";

import Image from "next/image";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { AboutMissionDataDto } from "../types";

export interface AboutMissionCollageSectionProps {
  data: AboutMissionDataDto;
  className?: string;
}

/**
 * About Mission & 5-Photo Collage Section
 *
 * Exact match to Figma design:
 * - Left Section (7 columns out of 12):
 *   - Mission headline spanning across the left section above both sub-columns.
 *   - Directly below the headline, two side-by-side sub-columns starting at the exact same level (Zero gap!):
 *     - Sub-column A (Classroom photo, ~58% of left section).
 *     - Sub-column B (Discussion photo top + Collaboration photo bottom, ~42% of left section).
 * - Right Section (5 columns out of 12):
 *   - Starts at the very top (aligned with the mission headline top).
 *   - Tall Workstation photo on top.
 *   - Celebration photo on bottom.
 */
export function AboutMissionCollageSection({
  data,
  className,
}: AboutMissionCollageSectionProps) {
  const [
    classroomImg,
    discussionImg,
    collaborationImg,
    workstationImg,
    celebrationImg,
  ] = data.collageImages;

  return (
    <Section
      className={cn("bg-[#FAF8F5] pt-4 sm:pt-8 pb-14 sm:pb-20", className)}
    >
      <Container>
        {/* 12-Column Responsive Layout Matching Figma Exactly */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7 items-start">
          {/* Left Section (7 cols): Headline spanning on top + 2 photo columns below */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Headline spanning across both sub-columns */}
            <div className="mb-5 flex flex-col gap-3 sm:mb-6 lg:mb-7">
              {data.missionText.split(/\n+/).filter(Boolean).map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "font-manrope text-xl sm:text-2xl lg:text-[27px] font-bold text-[#1B1C1A] leading-[1.32] tracking-tight"
                      : "font-plus-jakarta-sans text-sm sm:text-base leading-relaxed text-neutral-700"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Sub-grid of photos starting immediately beneath the headline */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-start">
              {/* Sub-column 1: Classroom Photo (7 cols of 12 in left section) */}
              <div className="sm:col-span-7">
                {classroomImg && (
                  <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[8px] sm:rounded-[12px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                    <Image
                      src={classroomImg.src}
                      alt={classroomImg.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 35vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}
              </div>

              {/* Sub-column 2: Discussion + Collaboration Stack (5 cols of 12 in left section) */}
              <div className="sm:col-span-5 flex flex-col gap-4 sm:gap-5 lg:gap-6">
                {discussionImg && (
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[8px] sm:rounded-[12px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                    <Image
                      src={discussionImg.src}
                      alt={discussionImg.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}

                {collaborationImg && (
                  <div className="relative aspect-[4/2.9] w-full overflow-hidden rounded-[8px] sm:rounded-[12px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                    <Image
                      src={collaborationImg.src}
                      alt={collaborationImg.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Section (5 cols): Starts at top level with headline + Workstation & Celebration Stack */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 lg:gap-6">
            {workstationImg && (
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[8px] sm:rounded-[12px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                <Image
                  src={workstationImg.src}
                  alt={workstationImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}

            {celebrationImg && (
              <div className="relative aspect-[4/1.7] w-full overflow-hidden rounded-[8px] sm:rounded-[12px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                <Image
                  src={celebrationImg.src}
                  alt={celebrationImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
