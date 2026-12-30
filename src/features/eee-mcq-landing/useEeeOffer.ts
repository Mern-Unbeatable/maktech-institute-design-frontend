"use client";

import { useSyncExternalStore } from "react";

import { padZero } from "@/features/sae-landing/hooks/useCountdown";

const START_KEY = "maktech_eee_offer_start";
const SEEN_KEY = "maktech_eee_offer_seen";
const DURATION_MS = 24 * 60 * 60 * 1000;

let startedAt = 0;
let dismissed: boolean | undefined;

// shortcut: per-browser timer, cleared with site data; move server-side when real checkout exists.
function getStartedAt(): number {
  if (startedAt) return startedAt;

  let stored = 0;
  try {
    stored = Number(localStorage.getItem(START_KEY));
  } catch {
    // Storage blocked: fall back to the cookie.
  }
  const cookie = Number(document.cookie.match(new RegExp(`(?:^|; )${START_KEY}=(\\d+)`))?.[1]);
  const saved = [stored, cookie].filter((value) => Number.isFinite(value) && value > 0);
  startedAt = saved.length > 0 ? Math.min(...saved) : Date.now();

  try {
    localStorage.setItem(START_KEY, String(startedAt));
  } catch {
    // The cookie below still persists it.
  }
  document.cookie = `${START_KEY}=${startedAt};max-age=${400 * 86400};path=/;SameSite=Lax`;
  return startedAt;
}

function getSecondsLeft(): number {
  const left = getStartedAt() + DURATION_MS - Date.now();
  return Math.ceil(Math.min(DURATION_MS, Math.max(0, left)) / 1000);
}

function subscribe(onTick: () => void): () => void {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

function isDismissed(): boolean {
  if (dismissed === undefined) {
    try {
      dismissed = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      dismissed = false;
    }
  }
  return dismissed;
}

export function dismissEeeOffer(): void {
  dismissed = true;
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // In-memory flag still holds for this visit.
  }
}

/** Seconds left in this visitor's 24h offer; `-1` before hydration (and after dismissal if `untilDismissed`). */
export function useEeeOfferLeft(untilDismissed = false): number {
  return useSyncExternalStore(
    subscribe,
    () => {
      const left = getSecondsLeft();
      return untilDismissed && isDismissed() ? -1 : left;
    },
    () => -1,
  );
}

export function useEeeOfferExpired(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => getSecondsLeft() === 0,
    () => false,
  );
}

export function formatEeeOfferLeft(left: number): string {
  const total = left < 0 ? DURATION_MS / 1000 : left;
  return [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map(padZero)
    .join(":");
}
