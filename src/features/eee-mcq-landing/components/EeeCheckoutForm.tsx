"use client";

import {
  ArrowRight,
  Circle,
  CircleAlert,
  CircleCheck,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";

import { EEE_EDITIONS } from "../data";
import { useEeeOfferExpired } from "../useEeeOffer";

const FIELDS = [
  { name: "name", type: "text", icon: User, hintClass: "", pattern: /.{2,}/ },
  {
    name: "email",
    type: "email",
    icon: Mail,
    hintClass: "text-brand-action",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  {
    name: "phone",
    type: "tel",
    icon: Phone,
    hintClass: "text-brand-muted-text",
    pattern: /^01[3-9]\d{8}$/,
  },
] as const;

const GATEWAYS = [
  { name: "bKash", en: "/payments/bkash.svg", bn: "/payments/bkash-bn.svg" },
  { name: "Nagad", en: "/payments/nagad.png", bn: "/payments/nagad.png" },
] as const;

function StepTitle({ step, title, className }: { step: number; title: string; className: string }) {
  return (
    <h4
      className={cn(
        "text-brand-hero-dark flex items-center gap-2 text-base font-bold sm:text-lg",
        className,
      )}
    >
      <span className="bg-brand-action font-plus-jakarta-sans flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
        {step}
      </span>
      {title}
    </h4>
  );
}

/**
 * Order form for the question bank.
 * LAYOUT: Step 1 (name, email, phone, edition cards) → step 2 (bKash/Nagad logo tiles, full-width CTA) → result card.
 */
export function EeeCheckoutForm() {
  const t = useTranslations("eeeMcqPage.form");
  const tExpired = useTranslations("eeeMcqPage.expired");
  const expired = useEeeOfferExpired();
  const locale = useLocale() === "bn" ? "bn" : "en";
  const editionNotes = t.raw("editionNotes") as string[];
  const [gateway, setGateway] = useState<(typeof GATEWAYS)[number]>(GATEWAYS[0]);
  const [invalid, setInvalid] = useState<string[]>([]);
  const [orderUrl, setOrderUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? "").trim();

    const errors = FIELDS.filter((field) => !field.pattern.test(read(field.name))).map(
      (field) => field.name,
    );
    setInvalid(errors);
    if (errors.length > 0) {
      setOrderUrl(null);
      return;
    }

    // shortcut: no payment gateway yet, so orders go to WhatsApp; replace when real checkout exists.
    const message = [
      `MAKTECH EEE MCQ Question Bank — Order (৳${expired ? 650 : 199})`,
      `Name: ${read("name")}`,
      `Email: ${read("email")}`,
      `Phone: ${read("phone")}`,
      `Edition: ${read("edition")}`,
      `Payment: ${gateway.name}`,
    ].join("\n");
    const url = `${siteConfig.links.whatsapp}?text=${encodeURIComponent(message)}`;
    setOrderUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <form noValidate onSubmit={handleSubmit}>
        <StepTitle step={1} title={t("step1")} className="mb-5" />

        <div className="space-y-4">
          {FIELDS.map(({ icon: Icon, ...field }) => {
            const id = `cust-${field.name}`;
            const hasError = invalid.includes(field.name);
            return (
              <div key={field.name}>
                <label
                  htmlFor={id}
                  className="text-brand-hero-dark mb-1.5 block text-sm font-semibold"
                >
                  {t(`${field.name}.label`)} <span className="text-red-500">*</span>
                  {field.name !== "name" ? (
                    <span className={cn("ml-1 text-xs font-normal", field.hintClass)}>
                      {t(`${field.name}.hint`)}
                    </span>
                  ) : null}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <input
                    id={id}
                    name={field.name}
                    type={field.type}
                    placeholder={t(`${field.name}.placeholder`)}
                    maxLength={field.type === "tel" ? 11 : undefined}
                    inputMode={field.type === "tel" ? "numeric" : undefined}
                    required
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${id}-error` : undefined}
                    className="focus:border-brand-action focus:ring-brand-action/20 w-full rounded-xl border border-neutral-300 py-3 pr-4 pl-10 text-base transition outline-none placeholder:text-neutral-400 focus:ring-2 sm:text-sm"
                  />
                </div>
                {hasError ? (
                  <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-500">
                    <CircleAlert
                      className="mr-1 inline-block size-3.5 align-[-0.2em]"
                      aria-hidden="true"
                    />
                    {t(`${field.name}.error`)}
                  </p>
                ) : null}
              </div>
            );
          })}

          <fieldset>
            <legend className="text-brand-hero-dark mb-1.5 block text-sm font-semibold">
              {expired ? tExpired("edition") : t("edition")}
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {EEE_EDITIONS.map((edition, index) => (
                <label key={edition.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="edition"
                    value={edition.value}
                    defaultChecked={index === 0}
                    className="peer sr-only"
                  />
                  <div className="peer-checked:border-brand-action peer-checked:bg-brand-table-header peer-focus-visible:ring-brand-action/40 border-brand-border-subtle h-full rounded-xl border-2 p-3 text-center transition peer-focus-visible:ring-2">
                    <div className="text-brand-hero-dark text-xs font-bold">{edition.title}</div>
                    <div className="text-brand-muted-text text-[11px]">{editionNotes[index]}</div>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="border-brand-border-subtle mt-7 border-t pt-6">
          <StepTitle step={2} title={t("step2")} className="mb-3" />

          <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-3.5">
            {GATEWAYS.map((item) => {
              const active = item.name === gateway.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-label={item.name}
                  aria-pressed={active}
                  onClick={() => setGateway(item)}
                  className={cn(
                    "relative flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 bg-white px-3 pt-6 pb-3 transition sm:py-4",
                    active
                      ? "border-brand-action ring-brand-action/15 ring-2"
                      : "border-brand-border-subtle hover:border-brand-action/50",
                  )}
                >
                  <Image
                    src={item[locale]}
                    alt={item.name}
                    width={96}
                    height={44}
                    className="h-11 w-24 object-contain"
                  />
                  <span className="text-brand-muted-text text-[11px]">Instant Auto-Verify</span>
                  {active ? (
                    <CircleCheck
                      className="text-brand-action absolute top-2 right-2 size-4 sm:size-5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="absolute top-2 right-2 size-4 text-neutral-300 sm:size-5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="submit"
            className="bg-brand-action hover:bg-brand-action-hover shadow-cta flex w-full items-center justify-center gap-2.5 rounded-2xl px-4 py-4 text-base font-bold text-white transition sm:px-6 sm:text-lg"
          >
            <Lock className="size-4 shrink-0" aria-hidden="true" />
            <span>{(expired ? tExpired : t)("pay", { gateway: gateway.name })}</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </button>
          <p className="text-brand-muted-text mt-2.5 text-center text-[11px]">
            <ShieldCheck
              className="text-brand-action mr-1 inline-block size-3.5 align-[-0.2em]"
              aria-hidden="true"
            />
            {t("secure")}
          </p>
        </div>
      </form>

      {orderUrl ? (
        <div
          role="status"
          className="border-brand-border bg-brand-table-header mt-6 rounded-2xl border-2 p-5 sm:p-6"
        >
          <h4 className="text-brand-hero-dark text-base font-bold sm:text-lg">
            {t("resultTitle")}
          </h4>
          <p className="text-brand-hero-text mt-1 mb-4 text-xs sm:text-sm">
            {t("resultText", { gateway: gateway.name })}
          </p>
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-action hover:bg-brand-action-hover flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white transition"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {t("openWhatsapp")}
          </a>
        </div>
      ) : null}
    </>
  );
}
