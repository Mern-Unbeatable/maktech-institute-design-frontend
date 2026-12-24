"use client";

import { useSyncExternalStore } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

const ZERO_PARTS: CountdownParts = { days: 0, hours: 0, mins: 0, secs: 0 };

function subscribe(onTick: () => void): () => void {
  const intervalId = window.setInterval(onTick, 1000);
  return () => window.clearInterval(intervalId);
}

/** Whole seconds since epoch — a primitive snapshot keeps React from re-rendering needlessly. */
function getSnapshot(): number {
  return Math.floor(Date.now() / 1000);
}

/** `0` means "not hydrated yet" so server and first client render stay identical. */
function getServerSnapshot(): number {
  return 0;
}

export function padZero(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

/**
 * Ticking countdown to an ISO timestamp.
 * Returns zeros until hydration, then updates once per second.
 */
export function useCountdown(targetIso: string): CountdownParts {
  const nowSeconds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (nowSeconds === 0) return ZERO_PARTS;

  const distanceMs = new Date(targetIso).getTime() - nowSeconds * 1000;
  if (distanceMs <= 0) return ZERO_PARTS;

  const totalSeconds = Math.floor(distanceMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    mins: Math.floor((totalSeconds % 3600) / 60),
    secs: totalSeconds % 60,
  };
}
