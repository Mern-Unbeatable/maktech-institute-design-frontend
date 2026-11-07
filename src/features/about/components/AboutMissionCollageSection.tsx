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
    <Section className={cn("bg-[#FAF8F5] pt-6 pb-12 sm:pb-16", className)}>
      <Container>
        {/* Responsive Asymmetric Collage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Column (5 cols): Mission Headline + Classroom Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
            <h2 className="font-manrope text-xl sm:text-2xl lg:text-[28px] font-bold text-[#121212] leading-[1.35] tracking-tight">
              {data.missionText}
            </h2>

            {classroomImg && (
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[18px] sm:rounded-[22px] border border-neutral-200/80 shadow-xs bg-neutral-100">
                <Image
                  src={classroomImg.src}
                  alt={classroomImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}
          </div>

          {/* Middle Column (3.5 cols): Discussion + Collaboration Stack */}
          <div className="lg:col-span-3.5 space-y-5 sm:space-y-6">
            {discussionImg && (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] sm:rounded-[22px] border border-neutral-200/80 shadow-xs bg-neutral-100">
                <Image
                  src={discussionImg.src}
                  alt={discussionImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}

            {collaborationImg && (
              <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[18px] sm:rounded-[22px] border border-neutral-200/80 shadow-xs bg-neutral-100">
                <Image
                  src={collaborationImg.src}
                  alt={collaborationImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}
          </div>

          {/* Right Column (3.5 cols): Workstation + Celebration Stack */}
          <div className="lg:col-span-3.5 space-y-5 sm:space-y-6">
            {workstationImg && (
              <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-[18px] sm:rounded-[22px] border border-neutral-200/80 shadow-xs bg-neutral-100">
                <Image
                  src={workstationImg.src}
                  alt={workstationImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}

            {celebrationImg && (
              <div className="relative aspect-[4/2.6] w-full overflow-hidden rounded-[18px] sm:rounded-[22px] border border-neutral-200/80 shadow-xs bg-neutral-100">
                <Image
                  src={celebrationImg.src}
                  alt={celebrationImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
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

