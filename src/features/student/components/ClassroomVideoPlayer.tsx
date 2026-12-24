"use client";

import {
  Maximize,
  Minimize,
  Pause,
  Play,
  Settings,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface ClassroomVideoPlayerProps {
  src?: string;
  poster?: string;
  title?: string;
  onEnded?: () => void;
  onProgress?: (progressRatio: number) => void;
  className?: string;
}

export function ClassroomVideoPlayer({
  src = "/institute-showcase.mp4",
  poster = "/images/student/classroom-video-poster.jpg",
  title = "Introduction to Google Ads & Digital Advertising",
  onEnded,
  onProgress,
  className,
}: ClassroomVideoPlayerProps) {
  const t = useTranslations("studentLearning.player");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(262); // 04:22 default fallback
  const [duration, setDuration] = useState<number>(765); // 12:45 default fallback
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);
  const [isPosterActive, setIsPosterActive] = useState<boolean>(true);

  // Auto-hide controls timeout
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialMount = useRef<boolean>(true);

  // When selected lesson or video source changes, immediately start playing
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsPosterActive(false);
      })
      .catch(() => {
        // Handled if browser restricts initial autoplay
      });
  }, [src, title]);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const isMobileViewport = () =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;

  const isIOSDevice = () => {
    if (typeof navigator === "undefined") return false;
    const ua = navigator.userAgent;
    const iOSUa = /iPad|iPhone|iPod/i.test(ua);
    // iPadOS 13+ reports as MacIntel but is touch
    const iPadOs =
      navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return iOSUa || iPadOs;
  };

  type IOSVideoElement = HTMLVideoElement & {
    webkitEnterFullscreen?: () => void;
    webkitExitFullscreen?: () => void;
    webkitDisplayingFullscreen?: boolean;
    webkitSupportsFullscreen?: boolean;
  };

  const lockLandscape = async () => {
    try {
      const orientation = screen.orientation as ScreenOrientation & {
        lock?: (orientation: string) => Promise<void>;
      };
      if (orientation?.lock) {
        await orientation.lock("landscape");
      }
    } catch {
      // iOS Safari does not support orientation.lock — native FS still allows rotate
    }
  };

  const unlockOrientation = () => {
    try {
      screen.orientation?.unlock?.();
    } catch {
      // ignore
    }
  };

  /**
   * Enter fullscreen for landscape viewing.
   * CRITICAL (iOS): `webkitEnterFullscreen` must run synchronously inside the
   * user-gesture handler. Calling it after `play().then(...)` loses the gesture
   * and silently fails on iPhone/iPad.
   */
  const enterFullscreenLandscape = (opts?: { syncForGesture?: boolean }) => {
    const container = containerRef.current;
    const video = videoRef.current as IOSVideoElement | null;
    if (!container || !video) return false;

    // iOS path — sync only, video-element fullscreen
    if (
      isIOSDevice() &&
      typeof video.webkitEnterFullscreen === "function"
    ) {
      try {
        video.webkitEnterFullscreen();
        setIsFullscreen(true);
        return true;
      } catch {
        return false;
      }
    }

    // Android / desktop — Fullscreen API on the player shell
    const runAsync = async () => {
      try {
        if (container.requestFullscreen) {
          await container.requestFullscreen();
        } else {
          const anyContainer = container as HTMLElement & {
            webkitRequestFullscreen?: () => Promise<void> | void;
          };
          await anyContainer.webkitRequestFullscreen?.();
        }
        setIsFullscreen(true);
        await lockLandscape();
      } catch {
        // Fullscreen may be blocked; playback still continues
      }
    };

    if (opts?.syncForGesture) {
      void runAsync();
    } else {
      void runAsync();
    }
    return true;
  };

  const exitFullscreen = async () => {
    const video = videoRef.current as IOSVideoElement | null;
    try {
      if (video?.webkitDisplayingFullscreen && video.webkitExitFullscreen) {
        video.webkitExitFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
    unlockOrientation();
    setIsFullscreen(false);
  };

  const togglePlay = (opts?: { openLandscape?: boolean }) => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      const shouldOpenLandscape = Boolean(opts?.openLandscape && isMobileViewport());

      setIsPosterActive(false);
      setIsPlaying(true);

      // Kick off playback (do not await before iOS fullscreen)
      const playPromise = video.play();

      // iOS: webkitEnterFullscreen MUST stay in this sync user-gesture turn
      if (shouldOpenLandscape && isIOSDevice()) {
        enterFullscreenLandscape({ syncForGesture: true });
      }

      void playPromise
        .then(() => {
          // Android/desktop: request shell fullscreen after play resolves
          if (shouldOpenLandscape && !isIOSDevice()) {
            enterFullscreenLandscape();
          }
        })
        .catch(() => {
          // Autoplay/fullscreen policy — keep UI in playing intent; user can retry
        });
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const cur = videoRef.current.currentTime;
      const dur = videoRef.current.duration || duration;
      setCurrentTime(cur);
      if (dur > 0 && onProgress) {
        onProgress(cur / dur);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current && videoRef.current.duration) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = newProgress * duration;

    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      if (onProgress) {
        onProgress(newProgress);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      if (val === 0) {
        setIsMuted(true);
        videoRef.current.muted = true;
      } else if (isMuted) {
        setIsMuted(false);
        videoRef.current.muted = false;
      }
    }
  };

  const changePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
    setShowSpeedMenu(false);
  };

  const toggleFullscreen = () => {
    const video = videoRef.current as IOSVideoElement | null;
    const iosFs = Boolean(video?.webkitDisplayingFullscreen);
    if (document.fullscreenElement || iosFs || isFullscreen) {
      void exitFullscreen();
      return;
    }
    // Keep sync for iOS gesture requirements
    enterFullscreenLandscape({ syncForGesture: true });
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = !!document.fullscreenElement;
      setIsFullscreen(active);
      if (!active) unlockOrientation();
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);

    const video = videoRef.current as
      | (HTMLVideoElement & {
          webkitDisplayingFullscreen?: boolean;
          addEventListener: HTMLVideoElement["addEventListener"];
          removeEventListener: HTMLVideoElement["removeEventListener"];
        })
      | null;

    const handleWebkitBegin = () => setIsFullscreen(true);
    const handleWebkitEnd = () => {
      setIsFullscreen(false);
      unlockOrientation();
    };

    video?.addEventListener("webkitbeginfullscreen", handleWebkitBegin);
    video?.addEventListener("webkitendfullscreen", handleWebkitEnd);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
      video?.removeEventListener("webkitbeginfullscreen", handleWebkitBegin);
      video?.removeEventListener("webkitendfullscreen", handleWebkitEnd);
    };
  }, []);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3500);
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 34.2; // 04:22 / 12:45 is ~34.2%

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-[16px] border border-neutral-800 bg-black shadow-lg sm:rounded-[20px]",
        "[&:fullscreen]:h-screen [&:fullscreen]:w-screen [&:fullscreen]:rounded-none [&:fullscreen]:border-0",
        "[&:-webkit-full-screen]:h-screen [&:-webkit-full-screen]:w-screen [&:-webkit-full-screen]:rounded-none",
        className,
      )}
    >
      {/* 1. Video Element & Poster — slightly taller on mobile; 16:9 from lg */}
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-black sm:aspect-[16/10] lg:aspect-video [&:fullscreen]:aspect-auto [&:fullscreen]:h-full group-[:fullscreen]:aspect-auto group-[:fullscreen]:h-full group-[:-webkit-full-screen]:aspect-auto group-[:-webkit-full-screen]:h-full">
        <video
          ref={(node) => {
            videoRef.current = node;
            if (node) {
              // Legacy iOS Safari attrs (React camelCase covers modern playsInline)
              node.setAttribute("webkit-playsinline", "true");
              node.setAttribute("x-webkit-airplay", "allow");
            }
          }}
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          controls={false}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => {
            setIsPlaying(false);
            if (onEnded) onEnded();
          }}
          onClick={() => togglePlay()}
          className="size-full cursor-pointer object-contain bg-black lg:object-cover"
        />

        {/* Fallback Poster Image if video is idle or hasn't started */}
        {isPosterActive && (
          <div
            onClick={() => togglePlay({ openLandscape: true })}
            className="absolute inset-0 cursor-pointer overflow-hidden bg-black"
          >
            <Image
              src={poster}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 65vw"
              priority
            />
          </div>
        )}

        {/* Center Play Button — on mobile opens landscape fullscreen */}
        {!isPlaying && (
          <button
            type="button"
            onClick={() => togglePlay({ openLandscape: true })}
            aria-label={t("play")}
            className="absolute inset-0 z-10 m-auto flex size-16 sm:size-20 cursor-pointer items-center justify-center rounded-full bg-[#121212]/80 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-[#FD640F] active:scale-95"
          >
            <Play className="ml-1 size-8 sm:size-10 fill-white text-white" />
          </button>
        )}

        {/* 2. Video Player Bottom Controls Overlay (Matching Figma Screenshot) */}
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-3 pt-10 transition-opacity duration-300 sm:px-6 sm:pb-4",
            showControls || !isPlaying ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          {/* Progress Scrubber Bar */}
          <div
            onClick={handleSeek}
            className="group/scrub relative flex h-2 w-full cursor-pointer items-center"
          >
            {/* Background Track */}
            <div className="h-1 w-full rounded-full bg-white/30 transition-all group-hover/scrub:h-2">
              {/* Played Orange Fill (#FD640F from Figma) */}
              <div
                style={{ width: `${progressPercent}%` }}
                className="relative h-full rounded-full bg-[#FD640F]"
              >
                {/* Thumb Indicator */}
                <div className="absolute -top-1 -right-1.5 size-3 sm:size-3.5 rounded-full bg-white shadow-xs" />
              </div>
            </div>
          </div>

          {/* Controls Bar Row */}
          <div className="flex items-center justify-between text-white">
            {/* Left Controls: Play/Pause, Volume, Timecode */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Play / Pause Toggle */}
              <button
                type="button"
                onClick={() => togglePlay()}
                aria-label={isPlaying ? t("pause") : t("play")}
                className="flex size-7 cursor-pointer items-center justify-center text-white transition-transform hover:scale-110 hover:text-[#FD640F]"
              >
                {isPlaying ? (
                  <Pause className="size-5 fill-white" />
                ) : (
                  <Play className="size-5 fill-white ml-0.5" />
                )}
              </button>

              {/* Volume Mute & Slider */}
              <div className="group/vol flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? t("unmute") : t("mute")}
                  className="flex size-7 cursor-pointer items-center justify-center text-white transition-colors hover:text-[#FD640F]"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="size-5" />
                  ) : (
                    <Volume2 className="size-5" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume slider"
                  className="hidden h-1 w-16 cursor-pointer accent-[#FD640F] sm:block"
                />
              </div>

              {/* Timecode (e.g. 04:22 / 12:45) */}
              <div className="font-manrope select-none text-xs font-medium tracking-tight text-white/90 sm:text-sm">
                <span>{formatTime(currentTime)}</span>
                <span className="mx-1 text-white/60">/</span>
                <span className="text-white/70">{formatTime(duration)}</span>
              </div>
            </div>

            {/* Right Controls: Settings Gear & Fullscreen */}
            <div className="relative flex items-center gap-2 sm:gap-3">
              {/* Playback Speed Menu */}
              {showSpeedMenu && (
                <div className="absolute bottom-10 right-8 z-30 flex flex-col gap-1 rounded-[12px] border border-neutral-700 bg-[#1A1A1A] p-2 text-xs text-white shadow-xl">
                  <div className="border-b border-neutral-700 px-3 py-1 text-[11px] font-semibold text-neutral-400">
                    {t("playbackSpeed")}
                  </div>
                  {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => changePlaybackRate(rate)}
                      className={cn(
                        "rounded-[6px] px-3 py-1.5 text-left transition-colors hover:bg-neutral-800",
                        playbackRate === rate ? "font-bold text-[#FD640F]" : "text-neutral-200",
                      )}
                    >
                      {rate === 1 ? t("normalSpeed") : `${rate}x`}
                    </button>
                  ))}
                </div>
              )}

              {/* Settings Icon */}
              <button
                type="button"
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                aria-label={t("settings")}
                className="flex size-7 cursor-pointer items-center justify-center text-white transition-colors hover:text-[#FD640F]"
              >
                <Settings className="size-4 sm:size-5" />
              </button>

              {/* Fullscreen Toggle */}
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? t("exitFullscreen") : t("fullscreen")}
                className="flex size-7 cursor-pointer items-center justify-center text-white transition-colors hover:text-[#FD640F]"
              >
                {isFullscreen ? (
                  <Minimize className="size-4 sm:size-5" />
                ) : (
                  <Maximize className="size-4 sm:size-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
