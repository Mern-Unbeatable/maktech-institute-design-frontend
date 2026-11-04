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
 * - No thumbnail or overlay blocking the video
 * - Full object-cover edge-to-edge fill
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

  // Append #t=0.001 if no hash exists to ensure browsers render first frame in paused state
  const resolvedSrc = videoSrc.includes("#") ? videoSrc : `${videoSrc}#t=0.001`;

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-[16px] bg-neutral-950 shadow-sm sm:rounded-[20px] lg:rounded-[24px]",
        aspectClass,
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
