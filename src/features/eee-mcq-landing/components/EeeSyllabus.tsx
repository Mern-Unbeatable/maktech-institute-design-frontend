"use client";

import { Info, Layers } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

import { EEE_SYLLABUS } from "../data";
import { useEeeOfferExpired } from "../useEeeOffer";

const LANGS = [
  { value: "both", label: "EN + বাংলা" },
  { value: "en", label: "English" },
  { value: "bn", label: "বাংলা" },
] as const;

/**
 * Table of contents with a language toggle.
 * LAYOUT: Card → dark header (title left, toggle right) → 1/2-col chapter rows → tinted footer CTA.
 */
export function EeeSyllabus() {
  const t = useTranslations("eeeMcqPage.syllabus");
  const tExpired = useTranslations("eeeMcqPage.expired");
  const expired = useEeeOfferExpired();
  const [lang, setLang] = useState<(typeof LANGS)[number]["value"]>("both");

  return (
    <div className="shadow-soft-card border-brand-border-subtle mb-14 overflow-hidden rounded-3xl border bg-white">
      <div className="bg-brand-footer flex flex-col justify-between gap-4 px-4 py-5 text-white sm:flex-row sm:items-center sm:px-6">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold sm:text-xl">
            <Layers className="text-brand-action size-5 shrink-0" aria-hidden="true" />
            {t("title")}
          </h3>
          <p className="mt-0.5 text-xs text-neutral-300 sm:text-sm">{t("subtitle")}</p>
        </div>
        <div className="bg-brand-hero-dark inline-flex shrink-0 self-start rounded-xl border border-white/10 p-1 sm:self-auto">
          {LANGS.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={lang === item.value}
              onClick={() => setLang(item.value)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-bold transition",
                lang === item.value
                  ? "bg-brand-action text-white"
                  : "text-neutral-300 hover:text-white",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:gap-3.5 sm:p-8 md:grid-cols-2">
        {EEE_SYLLABUS.map((item) => (
          <div
            key={item.id}
            className="bg-brand-hero-end hover:border-brand-action/40 border-brand-border-subtle flex items-center justify-between gap-2 rounded-2xl border p-3 transition hover:bg-white sm:gap-3 sm:p-3.5"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="bg-brand-stat-badge text-brand-primary font-plus-jakarta-sans flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold">
                {String(item.id).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                {lang === "bn" ? (
                  <div className="text-brand-hero-dark text-sm font-bold">{item.bn}</div>
                ) : (
                  <div className="font-plus-jakarta-sans text-brand-hero-dark text-sm font-bold">
                    {item.en}
                  </div>
                )}
                {lang === "both" ? (
                  <div className="text-brand-muted-text text-xs">{item.bn}</div>
                ) : null}
              </div>
            </div>
            <div className="font-plus-jakarta-sans flex shrink-0 flex-col items-end gap-1">
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                  item.tag === "High-Yield" || item.tag === "Viva Special"
                    ? "bg-brand-action text-white"
                    : "bg-brand-stat-card text-brand-action",
                )}
              >
                {item.count}
              </span>
              <span className="text-brand-muted-text text-[10px] font-semibold">{item.page}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-brand-table-header border-brand-action/15 flex flex-col items-center justify-between gap-3 border-t px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="text-brand-hero-dark text-xs font-semibold sm:text-sm">
          <Info
            className="text-brand-action mr-1.5 inline-block size-4 align-[-0.2em]"
            aria-hidden="true"
          />
          {t("summary")}
        </p>
        <a
          href="#checkout-section"
          className="text-brand-action hover:text-brand-action-hover shrink-0 text-xs font-bold underline sm:text-sm"
        >
          {expired ? tExpired("syllabusCta") : t("cta")}
        </a>
      </div>
    </div>
  );
}
