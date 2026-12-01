"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";

import { cn } from "@/lib/utils/cn";

export interface SingleVideoPlayerProps {
  videoSrc?: string;
  posterSrc?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  aspectRatio?: "16/9" | "2/1" | "21/9" | "auto";
  className?: string;
}

/**
 * Interactive Single Video Player matching user specification.
 *
 * BEHAVIOR:
 * - Rounded corners: rounded-[16px] sm:rounded-[20px] lg:rounded-[24px]
 * - Direct video rendering paused at first frame with native controls
 * - Mobile/tablet: full-width aspect box
 * - lg+: height capped to upper viewport; width shrinks with aspect ratio so it still fits
 */
export function SingleVideoPlayer({
  videoSrc = "/institute-showcase.mp4",
  autoPlay = false,
  loop = false,
  muted = false,
  controls = true,
  aspectRatio = "2/1",
  className,
}: SingleVideoPlayerProps) {
  const t = useTranslations("videoShowcase");
  const videoRef = useRef<HTMLVideoElement>(null);

  const aspectClass =
    aspectRatio === "2/1"
      ? "aspect-[16/9] md:aspect-[2/1]"
      : aspectRatio === "21/9"
        ? "aspect-[21/9]"
        : aspectRatio === "16/9"
          ? "aspect-[16/9]"
          : "aspect-auto";

  // Mobile/tablet stay full-width; lg+ caps height to the upper viewport and shrinks width with the ratio
  const viewportFitClass =
    aspectRatio === "2/1"
      ? "lg:max-h-[min(62vh,600px)] lg:w-[min(100%,calc(min(62vh,600px)*2))] xl:max-h-[min(60vh,640px)] xl:w-[min(100%,calc(min(60vh,640px)*2))] 2xl:max-h-[min(58vh,680px)] 2xl:w-[min(100%,calc(min(58vh,680px)*2))]"
      : aspectRatio === "21/9"
        ? "lg:max-h-[min(52vh,520px)] lg:w-[min(100%,calc(min(52vh,520px)*21/9))] xl:max-h-[min(50vh,560px)] xl:w-[min(100%,calc(min(50vh,560px)*21/9))] 2xl:max-h-[min(48vh,600px)] 2xl:w-[min(100%,calc(min(48vh,600px)*21/9))]"
        : aspectRatio === "16/9"
          ? "lg:max-h-[min(64vh,620px)] lg:w-[min(100%,calc(min(64vh,620px)*16/9))] xl:max-h-[min(62vh,660px)] xl:w-[min(100%,calc(min(62vh,660px)*16/9))] 2xl:max-h-[min(60vh,700px)] 2xl:w-[min(100%,calc(min(60vh,700px)*16/9))]"
          : "lg:max-h-[min(68vh,680px)]";

  // Append #t=0.001 if no hash exists to ensure browsers render first frame in paused state
  const resolvedSrc = videoSrc.includes("#") ? videoSrc : `${videoSrc}#t=0.001`;

  return (
    <div
      className={cn(
        "group relative mx-auto w-full overflow-hidden rounded-[16px] bg-neutral-950 shadow-sm sm:rounded-[20px] lg:rounded-[24px]",
        aspectClass,
        viewportFitClass,
        className,
      )}
    >
      <video
        ref={videoRef}
        src={resolvedSrc}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        preload="auto"
        controls={controls}
        className="size-full object-cover"
        aria-label={t("videoAriaLabel")}
      />
    </div>
  );
}
