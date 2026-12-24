import Image from "next/image";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface CourseCertificateSectionProps {
  certificateImage?: string;
  className?: string;
}

export function CourseCertificateSection({
  certificateImage = "/courses/course-certificate.svg",
  className,
}: CourseCertificateSectionProps) {
  const t = useTranslations("courseDetails");

  const isSvg = certificateImage.endsWith(".svg");

  return (
    <div className={cn("flex flex-col font-plus-jakarta-sans", className)}>
      <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-neutral-900">
        {t("certificateHeading")}
      </h2>
      <p className="mt-1 text-sm text-neutral-500 font-medium">
        {t("certificateSubtitle")}
      </p>

      {/* Certificate Framed Showcase Container */}
      <div className="mt-6 relative aspect-[16/10] max-w-[620px] w-full overflow-hidden rounded-[16px] bg-[#EAE6DF] p-3 sm:p-5 shadow-xs">
        <div className="relative h-full w-full overflow-hidden rounded-[10px] shadow-md bg-white border border-neutral-300/40">
          <Image
            src={certificateImage}
            alt={t("certificateHeading")}
            fill
            unoptimized={isSvg}
            priority
            sizes="(max-width: 768px) 100vw, 620px"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}

