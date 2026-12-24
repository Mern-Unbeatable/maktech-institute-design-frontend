"use client";

import { Check, Flame, X } from "lucide-react";
import { useEffect, useId } from "react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import type { CountdownParts } from "../hooks/useCountdown";
import type { SaePopupDto } from "../types";
import { SaeCountdownCells } from "./SaeCountdownCells";
import { SaeRichText } from "./SaeRichText";

export interface SaeUrgencyPopupProps {
  open: boolean;
  data: SaePopupDto;
  countdown: CountdownParts;
  closeLabel: string;
  onClose: () => void;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
}

/**
 * Timed / exit-intent launch alert.
 * LAYOUT: Fixed blur overlay → white `max-w-lg` card: dark header (close button top-right, flame Badge, h2 with orange day count)
 * → body (description, soft countdown strip, check-list, 2 stacked CTAs).
 */
export function SaeUrgencyPopup({
  open,
  data,
  countdown,
  closeLabel,
  onClose,
  onPrimaryCta,
  onSecondaryCta,
}: SaeUrgencyPopupProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[rgba(17,24,39,0.64)] p-4 backdrop-blur-[3px]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="font-plus-jakarta-sans border-brand-action/40 w-full max-w-lg overflow-hidden rounded-2xl border bg-white shadow-2xl"
      >
        <div className="bg-brand-footer relative px-6 py-5 text-white sm:px-7">
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="hover:bg-brand-action absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
          <Badge variant="action" className="mb-3 gap-1 font-bold">
            <Flame className="size-3.5" aria-hidden="true" />
            {data.badge}
          </Badge>
          <h2
            id={titleId}
            className="font-manrope pr-8 text-xl leading-snug font-bold sm:text-2xl"
          >
            {data.titleBefore}
            <span className="text-brand-action" suppressHydrationWarning>
              {countdown.days}
            </span>
            {data.titleAfter}
          </h2>
        </div>

        <div className="space-y-5 p-6 sm:p-7">
          <p className="text-brand-hero-text text-sm leading-relaxed sm:text-base">
            <SaeRichText
              segments={data.description}
              strongClassName="text-brand-hero-dark"
            />
          </p>

          <SaeCountdownCells
            variant="popup"
            parts={countdown}
            dayLabel={data.dayLabel}
            hourLabel={data.hourLabel}
            minLabel={data.minLabel}
            secLabel={data.secLabel}
          />

          <ul className="text-brand-hero-text space-y-2 text-sm">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <Check
                  className="text-brand-action mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <Button
              type="button"
              onClick={onPrimaryCta}
              className="w-full rounded-xl py-3.5 text-sm font-bold sm:text-base"
            >
              {data.primaryCta}
            </Button>
            <Button
              type="button"
              variant="lightOutline"
              onClick={onSecondaryCta}
              className="w-full rounded-xl py-3 text-sm"
            >
              {data.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
