"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

import type { CourseInstructorDto } from "@/features/courses/types";
import { cn } from "@/lib/utils/cn";

export interface CourseInstructorCardProps {
  /** Single instructor (legacy). Prefer `instructors` when multiple. */
  instructor?: CourseInstructorDto;
  /** Multiple instructors — left/right arrows appear when length > 1. */
  instructors?: CourseInstructorDto[];
  className?: string;
}

const DEFAULT_INSTRUCTOR: CourseInstructorDto = {
  name: "Mohammad Alamgir Kabir",
  role: "Chief Growth Architect at BizPartner 360",
  bio: "Chief Growth Architect at BizPartner 360 | Digital Marketing Assessor at Bangladesh Technical Education Board | Former Digital Marketing Manager at Fingerprint Information Technology Limited | Former Digital Marketing Strategist at BBC Media Action | Former Affiliate Marketing Specialist at Impact | Former Digital Marketing Specialist at PIXELESEO | Former Digital Marketing Specialist at Upwork",
  avatar: "/courses/instructor-alamgir.jpg",
};

function resolveInstructors(
  instructors: CourseInstructorDto[] | undefined,
  instructor: CourseInstructorDto | undefined,
): CourseInstructorDto[] {
  if (instructors && instructors.length > 0) return instructors;
  if (instructor) return [instructor];
  return [DEFAULT_INSTRUCTOR];
}

export function CourseInstructorCard({
  instructor,
  instructors,
  className,
}: CourseInstructorCardProps) {
  const t = useTranslations("courseDetails");
  const list = resolveInstructors(instructors, instructor);
  const hasMultiple = list.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = ((activeIndex % list.length) + list.length) % list.length;
  const current = list[safeIndex] ?? DEFAULT_INSTRUCTOR;

  const goPrev = () => {
    setActiveIndex((i) => (i - 1 + list.length) % list.length);
  };

  const goNext = () => {
    setActiveIndex((i) => (i + 1) % list.length);
  };

  return (
    <div className={cn("flex flex-col font-plus-jakarta-sans", className)}>
      <h2 className="font-manrope text-2xl font-bold text-neutral-900 sm:text-3xl">
        {t("instructorHeading")}
      </h2>

      {/*
        @container: stack when the card is in a narrow column (admin xl 2-col);
        side-by-side only when the card itself is wide enough.
      */}
      <div
        className={cn(
          "@container mt-6 w-full overflow-visible",
          // Room for half-outside arrows so they are not clipped by the column edge
          hasMultiple && "px-4 sm:px-5",
        )}
      >
        <div
          className={cn(
            "relative flex w-full flex-col items-center gap-5 overflow-visible rounded-[16px] bg-[#F2F0ED] p-5 sm:gap-6 sm:p-6",
            "@[40rem]:flex-row @[40rem]:items-start @[40rem]:justify-between @[40rem]:gap-8 @[40rem]:p-8",
            hasMultiple && "px-8 sm:px-10",
          )}
        >
          {hasMultiple ? (
            <>
              <button
                type="button"
                aria-label={t("instructorPrev")}
                onClick={goPrev}
                className="absolute top-1/2 left-0 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-200/90 bg-white text-neutral-700 shadow-xs transition-colors hover:border-neutral-300 hover:bg-neutral-50 active:scale-95 sm:size-9"
              >
                <ChevronLeft className="size-4 sm:size-4.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={t("instructorNext")}
                onClick={goNext}
                className="absolute top-1/2 right-0 z-10 flex size-8 translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-200/90 bg-white text-neutral-700 shadow-xs transition-colors hover:border-neutral-300 hover:bg-neutral-50 active:scale-95 sm:size-9"
              >
                <ChevronRight className="size-4 sm:size-4.5" aria-hidden="true" />
              </button>
            </>
          ) : null}

          <div className="relative order-1 size-32 shrink-0 overflow-hidden rounded-[12px] bg-neutral-300 shadow-xs sm:size-40 @[40rem]:order-2 @[40rem]:size-44">
            <Image
              src={current.avatar}
              alt={current.name}
              fill
              sizes="176px"
              className="object-cover"
            />
          </div>

          <div className="order-2 min-w-0 flex-1 text-center @[40rem]:order-1 @[40rem]:text-left">
            <h3 className="font-manrope text-lg font-bold text-neutral-900 sm:text-xl">
              {current.name}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed font-normal text-neutral-600 sm:text-sm">
              {current.bio}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
