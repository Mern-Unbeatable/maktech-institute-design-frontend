import Image from "next/image";
import { useTranslations } from "next-intl";

import type { CourseInstructorDto } from "@/features/courses/types";
import { cn } from "@/lib/utils/cn";

export interface CourseInstructorCardProps {
  instructor?: CourseInstructorDto;
  className?: string;
}

const DEFAULT_INSTRUCTOR: CourseInstructorDto = {
  name: "Mohammad Alamgir Kabir",
  role: "Chief Growth Architect at BizPartner 360",
  bio: "Chief Growth Architect at BizPartner 360 | Digital Marketing Assessor at Bangladesh Technical Education Board | Former Digital Marketing Manager at Fingerprint Information Technology Limited | Former Digital Marketing Strategist at BBC Media Action | Former Affiliate Marketing Specialist at Impact | Former Digital Marketing Specialist at PIXELESEO | Former Digital Marketing Specialist at Upwork",
  avatar: "/courses/instructor-alamgir.jpg",
};

export function CourseInstructorCard({
  instructor = DEFAULT_INSTRUCTOR,
  className,
}: CourseInstructorCardProps) {
  const t = useTranslations("courseDetails");

  return (
    <div className={cn("flex flex-col font-plus-jakarta-sans", className)}>
      <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-neutral-900">
        {t("instructorHeading")}
      </h2>

      <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 rounded-[16px] bg-[#F2F0ED] p-6 sm:p-8">
        {/* Left Column: Info & Bio */}
        <div className="flex-1 min-w-0">
          <h3 className="font-manrope text-lg sm:text-xl font-bold text-neutral-900">
            {instructor.name}
          </h3>
          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-neutral-600 font-normal">
            {instructor.bio}
          </p>
        </div>

        {/* Right Column: Photo */}
        <div className="relative size-36 sm:size-44 shrink-0 overflow-hidden rounded-[12px] bg-neutral-300 shadow-xs">
          <Image
            src={instructor.avatar}
            alt={instructor.name}
            fill
            sizes="176px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

