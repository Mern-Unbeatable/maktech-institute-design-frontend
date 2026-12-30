"use client";

import { formatEeeOfferLeft, useEeeOfferLeft } from "../useEeeOffer";

/** Offer countdown chip tied to this visitor's 24-hour offer. */
export function EeeCountdown() {
  const left = useEeeOfferLeft();

  return (
    <span className="rounded bg-white/10 px-2 py-0.5 font-bold text-white tabular-nums">
      {formatEeeOfferLeft(left)}
    </span>
  );
}
