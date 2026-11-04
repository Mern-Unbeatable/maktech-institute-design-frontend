"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { cn } from "@/lib/utils/cn";

export interface HeroTypewriterHeadingProps {
  titlePart1: string;
  titleAccent1: string;
  titlePart2: string;
  titleAccent2: string;
  className?: string;
}

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Animated Typing Effect Headline (H1) for HeroSection.
 *
 * FEATURES:
 * - Sequential typewriter animation through all 3 lines
 * - Preserves exact Figma line breaks and styling
 * - Zero layout shift (min-h per line preserves vertical space)
 * - Accessible sr-only heading for SEO and screen readers
 * - Seamless looping with 3.2s reading pause and smooth deletion
 * - Respects prefers-reduced-motion
 */
export function HeroTypewriterHeading({
  titlePart1,
  titleAccent1,
  titlePart2,
  titleAccent2,
  className,
}: HeroTypewriterHeadingProps) {
  const line1Part1 = titlePart1;
  const line1Accent1 = titleAccent1;
  const line2Text = titlePart2;
  const line3Text = titleAccent2;

  const len1Part1 = line1Part1.length;
  // +1 for the space between Part1 and Accent1
  const len1Total = len1Part1 + 1 + line1Accent1.length;
  const len2Total = line2Text.length;
  const len3Total = line3Text.length;
  const totalLength = len1Total + len2Total + len3Total;

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting" | "restartPause">("typing");

  useEffect(() => {
    if (!isMounted || prefersReducedMotion) return;

    let timeoutId: NodeJS.Timeout;

    if (phase === "typing") {
      if (progress < totalLength) {
        timeoutId = setTimeout(() => {
          setProgress((prev) => prev + 1);
        }, 65); // Natural typing speed
      } else {
        // Finished typing all lines, pause so user can read
        timeoutId = setTimeout(() => {
          setPhase("pausing");
        }, 3200);
      }
    } else if (phase === "pausing") {
      timeoutId = setTimeout(() => {
        setPhase("deleting");
      }, 500);
    } else if (phase === "deleting") {
      if (progress > 0) {
        timeoutId = setTimeout(() => {
          setProgress((prev) => Math.max(0, prev - 1));
        }, 30); // Faster backspacing
      } else {
        timeoutId = setTimeout(() => {
          setPhase("restartPause");
        }, 600);
      }
    } else if (phase === "restartPause") {
      timeoutId = setTimeout(() => {
        setPhase("typing");
      }, 300);
    }

    return () => clearTimeout(timeoutId);
  }, [phase, progress, totalLength, isMounted, prefersReducedMotion]);

  // Compute displayed text per segment
  // If not mounted yet (SSR) or prefers-reduced-motion is true, render full text
  const effectiveProgress = isMounted && !prefersReducedMotion ? progress : totalLength;
  const showCursor = isMounted && !prefersReducedMotion;

  // 1. Line 1
  let displayPart1 = "";
  let displayAccent1 = "";
  if (effectiveProgress <= len1Part1) {
    displayPart1 = line1Part1.slice(0, effectiveProgress);
  } else {
    displayPart1 = line1Part1;
    const accentProgress = effectiveProgress - len1Part1 - 1; // subtract 1 for space
    if (accentProgress > 0) {
      displayAccent1 = line1Accent1.slice(0, Math.min(accentProgress, line1Accent1.length));
    }
  }

  // 2. Line 2
  let displayLine2 = "";
  if (effectiveProgress > len1Total) {
    const line2Progress = effectiveProgress - len1Total;
    displayLine2 = line2Text.slice(0, Math.min(line2Progress, len2Total));
  }

  // 3. Line 3
  let displayLine3 = "";
  if (effectiveProgress > len1Total + len2Total) {
    const line3Progress = effectiveProgress - len1Total - len2Total;
    displayLine3 = line3Text.slice(0, Math.min(line3Progress, len3Total));
  }

  // Cursor position
  const cursorOnLine1 = effectiveProgress <= len1Total;
  const cursorOnLine2 = effectiveProgress > len1Total && effectiveProgress <= len1Total + len2Total;
  const cursorOnLine3 = effectiveProgress > len1Total + len2Total;

  const fullHeadline = `${line1Part1} ${line1Accent1} ${line2Text} ${line3Text}`;

  return (
    <h1
      className={cn(
        "font-manrope text-brand-hero-dark text-[28px] leading-[1.14] font-extrabold tracking-tight sm:text-[32px] md:text-[25px] md:leading-[1.14] lg:text-[38px] lg:leading-[1.14] xl:text-[53px] xl:leading-[1.15] 2xl:text-[60px] 2xl:leading-[1.15]",
        className,
      )}
    >
      {/* Full Plain Semantic Text for Screen Readers & SEO */}
      <span className="sr-only">{fullHeadline}</span>

      {/* Visual Animated Typwriter Lines */}
      <span aria-hidden="true" className="block">
        {/* Line 1: Stop Scrolling. */}
        <span className="block min-h-[1.14em]">
          <span>{displayPart1}</span>
          {effectiveProgress > len1Part1 && <span> </span>}
          <span className="text-brand-action">{displayAccent1}</span>
          {cursorOnLine1 && showCursor && <Cursor />}
        </span>

        {/* Line 2: Start Building */}
        <span className="block min-h-[1.14em] sm:whitespace-nowrap">
          <span>{displayLine2}</span>
          {cursorOnLine2 && showCursor && <Cursor />}
        </span>

        {/* Line 3: Your Future. */}
        <span className="text-brand-action block min-h-[1.14em] sm:whitespace-nowrap">
          <span>{displayLine3}</span>
          {cursorOnLine3 && showCursor && <Cursor />}
        </span>
      </span>
    </h1>
  );
}

/**
 * Animated Orange Typing Cursor
 */
function Cursor() {
  return (
    <span
      className="bg-brand-action ml-1.5 inline-block w-[3px] rounded-xs align-middle animate-pulse"
      style={{ height: "0.82em" }}
      aria-hidden="true"
    />
  );
}
