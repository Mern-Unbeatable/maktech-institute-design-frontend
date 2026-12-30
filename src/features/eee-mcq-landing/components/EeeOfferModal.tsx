"use client";

import { ArrowRight, Clock, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { dismissEeeOffer, formatEeeOfferLeft, useEeeOfferLeft } from "../useEeeOffer";

const PATHNAME = "/eee-mcq-question-bank";

/**
 * Site-wide EEE MCQ offer popup, once per browser session.
 * LAYOUT: Shared `Modal` (badge, title, description) → price + countdown panel → full-width CTA.
 */
export function EeeOfferModal() {
  const t = useTranslations("eeeMcqPage");
  const pathname = usePathname();
  const left = useEeeOfferLeft(true);
  const [closed, setClosed] = useState(false);

  const close = useCallback(() => {
    dismissEeeOffer();
    setClosed(true);
  }, []);

  if (closed || left < 0) return null;

  const expired = left === 0;

  return (
    <Modal
      open
      onClose={close}
      closeLabel={t("offerModal.close")}
      className="font-plus-jakarta-sans z-[60]"
      eyebrow={
        expired ? undefined : (
          <Badge variant="action" className="gap-1 font-bold">
            <Zap className="size-3.5" aria-hidden="true" />
            {t("bar.badge")}
          </Badge>
        )
      }
      title={t(expired ? "offerModal.regularTitle" : "offerModal.title")}
      description={t(expired ? "offerModal.regularText" : "offerModal.text")}
    >
      <div className="space-y-4">
        <div className="border-brand-action/30 bg-brand-table-header rounded-xl border p-4 text-center">
          <div className="text-brand-muted-text text-xs font-semibold">
            {expired ? (
              t("checkout.regular")
            ) : (
              <span className="line-through">{t("hero.regular")}</span>
            )}
          </div>
          <div className="font-manrope text-brand-action mt-1 text-3xl font-extrabold">
            {t(expired ? "expired.price" : "hero.price")}{" "}
            {expired ? null : (
              <span className="text-brand-stat-accent text-sm font-semibold">
                {t("hero.discount")}
              </span>
            )}
          </div>
          {expired ? null : (
            <div className="bg-brand-hero-dark mt-4 rounded-lg px-4 py-3">
              <div className="text-brand-action flex items-center justify-center gap-1.5 text-xs font-semibold">
                <Clock className="size-3.5" aria-hidden="true" />
                {t("bar.endsIn")}
              </div>
              <div
                role="timer"
                className="font-manrope mt-1 text-2xl font-extrabold tracking-wider text-white tabular-nums"
              >
                {formatEeeOfferLeft(left)}
              </div>
            </div>
          )}
        </div>

        <Link
          href={pathname === PATHNAME ? `${PATHNAME}#checkout-section` : PATHNAME}
          onClick={close}
          autoFocus
          className={cn(buttonVariants(), "w-full gap-2 rounded-xl py-3.5 font-bold")}
        >
          {t(expired ? "expired.heroCta" : "hero.cta")}
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </Modal>
  );
}
