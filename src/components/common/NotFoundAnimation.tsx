"use client";

import { Compass } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface NotFoundAnimationProps {
  className?: string;
}

/**
 * Animated 404 Canvas matching MakTech Institute's brand theme.
 * Features:
 * - Dynamic client-side Lottie web player (renders /animations/404-lottie.json)
 * - Brand-colored ambient radial glow (#FD640F / #FBD8BE / #FAF8F5)
 * - 3D stylized typography with central spinning radar portal
 * - Floating status chips (Error 404 & Track Lost)
 */
export function NotFoundAnimation({ className }: NotFoundAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLottieReady, setIsLottieReady] = useState(false);

  useEffect(() => {
    let anim: ReturnType<typeof import("lottie-web").default.loadAnimation> | null = null;
    let isMounted = true;

    import("lottie-web")
      .then((lottieModule) => {
        if (!isMounted || !containerRef.current) return;
        const lottie = lottieModule.default || lottieModule;

        anim = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop: true,
          autoplay: true,
          path: "/animations/404-lottie.json",
        });

        anim.addEventListener("DOMLoaded", () => {
          if (isMounted) setIsLottieReady(true);
        });
      })
      .catch(() => {
        // Fallback gracefully to CSS animation if Lottie fails
        if (isMounted) setIsLottieReady(false);
      });

    return () => {
      isMounted = false;
      if (anim) {
        anim.destroy();
      }
    };
  }, []);

  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-[560px] flex-col items-center justify-center select-none py-4 sm:py-6",
        className,
      )}
      aria-hidden="true"
    >
      {/* 1. Ambient Warm Orange Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[320px] rounded-full bg-gradient-to-tr from-[#FD640F]/20 via-[#FBD8BE]/30 to-transparent blur-3xl sm:size-[440px]"
        aria-hidden="true"
      />

      {/* 2. Lottie Animation Stage */}
      <div className="relative z-10 flex h-[200px] w-[260px] items-center justify-center sm:h-[260px] sm:w-[340px]">
        <div ref={containerRef} className="size-full" />

        {/* Fallback Pulse if Lottie is still loading */}
        {!isLottieReady && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="size-28 rounded-full border-4 border-brand-action/30 border-t-brand-action animate-spin" />
          </div>
        )}
      </div>

      {/* 3. High-Contrast Branded 404 Numerals */}
      <div className="relative z-20 -mt-10 flex items-center justify-center gap-2 sm:-mt-14 sm:gap-4 font-manrope font-extrabold tracking-tighter">
        {/* Left '4' (Dark Charcoal) */}
        <span className="text-6xl text-neutral-900 drop-shadow-sm transition-transform duration-500 hover:scale-105 sm:text-8xl lg:text-9xl">
          4
        </span>

        {/* Central '0' (Radar Tech Portal) */}
        <div className="relative flex size-18 items-center justify-center rounded-full border-[3px] border-brand-action/40 bg-gradient-to-b from-white to-[#FAF8F5] shadow-lg transition-transform duration-500 hover:scale-105 sm:size-24 lg:size-28">
          <div className="animate-spin text-brand-action" style={{ animationDuration: "14s" }}>
            <Compass className="size-8 sm:size-12 lg:size-14" aria-hidden="true" />
          </div>

          {/* Concentric Ping Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-brand-action/60 animate-ping opacity-25" />
        </div>

        {/* Right '4' (MakTech Orange Gradient) */}
        <span className="bg-gradient-to-br from-brand-action via-[#FF7B29] to-[#A73300] bg-clip-text text-6xl text-transparent drop-shadow-sm transition-transform duration-500 hover:scale-105 sm:text-8xl lg:text-9xl">
          4
        </span>
      </div>
    </div>
  );
}

