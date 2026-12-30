import type { ReactNode } from "react";

import { WhatsAppFloatingButton } from "@/components/common/WhatsAppFloatingButton";
import { EeeOfferModal } from "@/features/eee-mcq-landing/components/EeeOfferModal";

interface LandingLayoutProps {
  children: ReactNode;
}

/**
 * Standalone landing layout — intentionally renders no site Header/Footer,
 * the landing pages ship their own focused chrome.
 * WhatsApp FAB matches the public marketing contact action.
 */
export default function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <>
      {children}
      <div className="fixed bottom-6 right-6 z-40">
        <WhatsAppFloatingButton />
      </div>
      <EeeOfferModal />
    </>
  );
}
