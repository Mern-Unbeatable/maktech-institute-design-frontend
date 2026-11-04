"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface SingleVideoPlayerProps {
  videoSrc?: string;
  posterSrc?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  aspectRatio?: "16/9" | "2/1" | "21/9" | "auto";
  className?: string;
}

/**
 * Interactive Single Video Player matching Figma specification.
 *
 * FIDELITY & BEHAVIOR:
 * - Rounded corners: rounded-[16px] sm:rounded-[20px] lg:rounded-[24px]
 * - Full-bleed poster image from Figma covering 100% edge-to-edge
 * - Prominent, accessible centered Play button overlay
 * - HTML5 video playback with native controls activated on play
 */
export function SingleVideoPlayer({
  videoSrc = "/institute-showcase.mp4",
  posterSrc = "/video-poster.jpg",
  autoPlay = false,
  loop = false,
  muted = false,
  aspectRatio = "2/1",
  className,
}: SingleVideoPlayerProps) {
  const t = useTranslations("videoShowcase");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTogglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Fallback if browser blocks unmuted play
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play();
            setIsPlaying(true);
          }
        });
    }
  };

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);
  const handleEnded = () => setIsPlaying(false);

  const aspectClass =
    aspectRatio === "2/1"
      ? "aspect-[16/9] md:aspect-[2/1]"
      : aspectRatio === "21/9"
        ? "aspect-[21/9]"
        : aspectRatio === "16/9"
          ? "aspect-[16/9]"
          : "aspect-auto";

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
        src={videoSrc}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        preload="metadata"
        controls={isPlaying}
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
        className="size-full object-cover"
        aria-label={t("videoAriaLabel")}
      />

      {/* Full-bleed Edge-to-Edge Poster Image Covering 100% of the player container */}
      {!isPlaying && posterSrc && (
        <div className="pointer-events-none absolute inset-0 z-10 size-full">
          <Image
            src={posterSrc}
            alt={t("videoAriaLabel")}
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="size-full object-cover"
            priority
          />
        </div>
      )}

      {/* Prominent Play Button Overlay (visible when paused / idle) */}
      {!isPlaying && (
        <div
          onClick={handleTogglePlay}
          className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center bg-black/15 transition-colors hover:bg-black/25"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTogglePlay();
            }}
            aria-label={t("playVideo")}
            className="flex size-16 items-center justify-center rounded-full bg-white/95 text-[#FD640F] shadow-2xl backdrop-blur-sm transition-all duration-300 hover:scale-110 active:scale-95 sm:size-20 lg:size-24"
          >
            <Play
              className="size-7 translate-x-0.5 fill-[#FD640F] text-[#FD640F] transition-transform sm:size-8 lg:size-10"
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </div>
  );
}
