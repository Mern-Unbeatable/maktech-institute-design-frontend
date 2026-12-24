import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/Button";

import { padZero, type CountdownParts } from "../hooks/useCountdown";
import type { SaeUrgencyBarDto } from "../types";

export interface SaeUrgencyBarProps {
  data: SaeUrgencyBarDto;
  countdown: CountdownParts;
  onConfirmSeat: () => void;
}

/**
 * Top urgency strip (stuck to the top together with the header by `SaeLandingView`).
 * LAYOUT: Full-width dark bar → Container row: [pulse dot + badge text] [countdown chip] [circulars link + CTA]; wraps on mobile.
 */
export function SaeUrgencyBar({
  data,
  countdown,
  onConfirmSeat,
}: SaeUrgencyBarProps) {
  return (
    <div className="bg-brand-hero-dark/95 border-b border-white/10 text-white shadow-lg backdrop-blur-md">
      <Container className="font-plus-jakarta-sans flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="bg-brand-action absolute inline-flex size-full animate-ping rounded-full opacity-75" />
            <span className="bg-brand-action relative inline-flex size-2.5 rounded-full" />
          </span>
          <span className="font-bold">{data.badge}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold sm:text-sm">
          <span className="hidden font-normal text-white/70 md:inline">
            {data.countdownLabel}
          </span>
          <span className="text-brand-action tabular-nums" suppressHydrationWarning>
            {padZero(countdown.days)}d
          </span>
          <span className="text-white/50">:</span>
          <span className="tabular-nums" suppressHydrationWarning>
            {padZero(countdown.hours)}h
          </span>
          <span className="text-white/50">:</span>
          <span className="tabular-nums" suppressHydrationWarning>
            {padZero(countdown.mins)}m
          </span>
          <span className="text-white/50">:</span>
          <span className="text-brand-action tabular-nums" suppressHydrationWarning>
            {padZero(countdown.secs)}s
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#running-circulars"
            className="hover:text-brand-action hidden font-semibold text-white/90 underline sm:inline"
          >
            {data.seeCircularsLabel}
          </a>
          <Button
            type="button"
            onClick={onConfirmSeat}
            className="rounded-lg px-3.5 py-1.5 text-xs font-bold sm:text-sm"
          >
            {data.confirmSeatLabel}
          </Button>
        </div>
      </Container>
    </div>
  );
}
