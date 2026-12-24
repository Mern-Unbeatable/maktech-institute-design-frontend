"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils/cn";

export interface FooterBrandRevealProps {
  className?: string;
}

/**
 * Scroll-triggered footer wordmark: rises from below when near page bottom.
 * Text: "MAKTECH INSTITUTE" — sits over the bottom orange radial glow.
 */
export function FooterBrandReveal({ className }: FooterBrandRevealProps) {
  const desktopBrandRef = useRef<HTMLDivElement>(null);
  const mobileBrandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = [desktopBrandRef.current, mobileBrandRef.current].filter(
      (el): el is HTMLDivElement => Boolean(el),
    );
    if (!targets.length) return;

    // Clip below container — overflow-hidden keeps it invisible until reveal
    gsap.set(targets, { y: 600, opacity: 0 });

    let isShowing = false;

    const handleScroll = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 120;

      if (atBottom && !isShowing) {
        isShowing = true;
        gsap.to(targets, {
          y: 0,
          opacity: 1,
          duration: 2,
          ease: "power4.out",
          overwrite: true,
        });
      } else if (!atBottom && isShowing) {
        isShowing = false;
        gsap.to(targets, {
          y: 600,
          opacity: 0,
          duration: 0.2,
          ease: "power4.in",
          overwrite: true,
        });
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      gsap.killTweensOf(targets);
    };
  }, []);

  return (
    <div
      className={cn(
        "relative h-56 w-full overflow-hidden md:h-[25rem]",
        className,
      )}
      aria-hidden="true"
    >
      {/* Bottom orange radial glow (MakTech group palette) */}
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-28 h-[120%] bg-[radial-gradient(100%_100%_at_50%_100%,rgba(255,101,51,0.70)_0%,rgba(255,101,51,0.70)_38%,rgba(255,101,51,0.10)_62%,rgba(255,101,51,0)_82%)]"
      />

      {/* Desktop Brand Text */}
      <div
        ref={desktopBrandRef}
        className="absolute inset-x-0 top-6 z-10 hidden justify-center px-4 will-change-transform md:flex"
      >
        <p className="font-manrope max-w-full select-none whitespace-nowrap text-center text-[clamp(2rem,6.8vw,6.5rem)] leading-none font-extrabold tracking-[0.01em] text-brand-action/45">
          MAKTECH INSTITUTE
        </p>
      </div>

      {/* Mobile — fill width without clipping; slightly stronger opacity for readability */}
      <div
        ref={mobileBrandRef}
        className="pointer-events-none absolute inset-x-0 top-8 z-10 flex justify-center px-2.5 will-change-transform md:hidden"
      >
        <p className="font-manrope w-full max-w-full select-none whitespace-nowrap text-center text-[clamp(1.35rem,8.6vw,2.25rem)] leading-none font-extrabold tracking-[-0.035em] text-brand-action/55">
          MAKTECH INSTITUTE
        </p>
      </div>
    </div>
  );
}
