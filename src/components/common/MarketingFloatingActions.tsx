"use client";

import { ScrollToTopButton } from "@/components/common/ScrollToTopButton";
import { WhatsAppFloatingButton } from "@/components/common/WhatsAppFloatingButton";
import { cn } from "@/lib/utils/cn";

export interface MarketingFloatingActionsProps {
  className?: string;
}

/**
 * Public-site floating actions: WhatsApp always; scroll-to-top only when footer is in view.
 * LAYOUT: Fixed stack `bottom-6 right-6`, column-reverse so WhatsApp stays on the bottom slot.
 */
export function MarketingFloatingActions({
  className,
}: MarketingFloatingActionsProps) {
  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-40 flex flex-col-reverse items-center gap-3",
        className,
      )}
    >
      <WhatsAppFloatingButton />
      <ScrollToTopButton visibilityMode="footer" />
    </div>
  );
}
