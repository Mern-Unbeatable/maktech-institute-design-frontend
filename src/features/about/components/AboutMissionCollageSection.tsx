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
 * About Mission & 5-Photo Asymmetric Collage Grid Section
 *
 * Exact match to Figma design (Image 1):
 * - 3 equal-width columns (grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6):
 *   - Column 1 (Left): Mission headline text on top + Classroom/workshop photo on bottom.
 *   - Column 2 (Middle): Offset from top + Discussion photo on top + Collaboration photo on bottom.
 *   - Column 3 (Right): Starts at very top + Tall workstation photo on top + Celebration photo on bottom.
 * - All three columns align precisely at the bottom.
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
        {/* 3-Column Equal Grid Matching Figma Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          {/* Column 1 (Left): Mission Headline Text + Classroom Photo */}
          <div className="flex flex-col justify-between h-full">
            <h2 className="font-manrope text-xl sm:text-2xl lg:text-[26px] xl:text-[28px] font-bold text-[#1B1C1A] leading-[1.32] tracking-tight mb-6 sm:mb-8 lg:mb-10">
              {data.missionText}
            </h2>

            {classroomImg && (
              <div className="relative aspect-[4/4.5] sm:aspect-[4/4.2] w-full overflow-hidden rounded-[16px] sm:rounded-[20px] shadow-sm border border-neutral-200/60 bg-neutral-100 mt-auto">
                <Image
                  src={classroomImg.src}
                  alt={classroomImg.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}
          </div>

          {/* Column 2 (Middle): Staggered Offset + Discussion & Collaboration Stack */}
          <div className="flex flex-col justify-end h-full gap-5 sm:gap-6 pt-0 md:pt-10 lg:pt-16">
            {discussionImg && (
              <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[16px] sm:rounded-[20px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                <Image
                  src={discussionImg.src}
                  alt={discussionImg.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}

            {collaborationImg && (
              <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[16px] sm:rounded-[20px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                <Image
                  src={collaborationImg.src}
                  alt={collaborationImg.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}
          </div>

          {/* Column 3 (Right): Starts at Top + Tall Workstation & Celebration Stack */}
          <div className="flex flex-col justify-between h-full gap-5 sm:gap-6">
            {workstationImg && (
              <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[16px] sm:rounded-[20px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                <Image
                  src={workstationImg.src}
                  alt={workstationImg.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}

            {celebrationImg && (
              <div className="relative aspect-[4/2.6] w-full overflow-hidden rounded-[16px] sm:rounded-[20px] shadow-sm border border-neutral-200/60 bg-neutral-100">
                <Image
                  src={celebrationImg.src}
                  alt={celebrationImg.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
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
