"use client";

import { ArrowRight, FlaskConical, Lightbulb } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

import { EEE_SAMPLE_QUESTIONS } from "../data";

const TABS = [
  { value: "en", label: "English Edition Sample" },
  { value: "bn", label: "বাংলা এডিশন স্যাম্পল" },
] as const;
const LETTERS = ["A", "B", "C", "D"];

/**
 * Sample MCQ practice with instant feedback.
 * LAYOUT: Bordered card → header (title left, edition tabs right) → 1/2-col question cards → score + CTA footer.
 */
export function EeeSampleQuiz() {
  const t = useTranslations("eeeMcqPage.quiz");
  const [lang, setLang] = useState<keyof typeof EEE_SAMPLE_QUESTIONS>(
    useLocale() === "bn" ? "bn" : "en",
  );
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const questions = EEE_SAMPLE_QUESTIONS[lang];
  const score = questions.filter((item, index) => answers[index] === item.ans).length;

  return (
    <div
      id="mcq-demo-section"
      className="border-brand-border shadow-soft-card rounded-3xl border-2 bg-white p-3.5 sm:p-10"
    >
      <div className="border-brand-border-subtle mb-6 flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-center">
        <div>
          <span className="bg-brand-stat-card text-brand-action font-plus-jakarta-sans mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
            <FlaskConical className="size-3.5" aria-hidden="true" /> LIVE SAMPLE PREVIEW
          </span>
          <h3 className="text-brand-hero-dark text-xl font-bold sm:text-2xl">{t("title")}</h3>
          <p className="text-brand-muted-text mt-1 text-xs sm:text-sm">{t("subtitle")}</p>
        </div>
        <div className="bg-brand-live-features-bg flex w-full shrink-0 self-start rounded-xl p-1 sm:inline-flex sm:w-auto md:self-auto">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={lang === tab.value}
              onClick={() => {
                setLang(tab.value);
                setAnswers({});
              }}
              className={cn(
                "flex-1 rounded-lg px-2 py-2 text-xs font-bold transition sm:flex-none sm:px-3.5",
                tab.value === "en" && "font-plus-jakarta-sans",
                lang === tab.value
                  ? "bg-brand-action text-white shadow-sm"
                  : "hover:text-brand-hero-dark text-brand-hero-text",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {questions.map((item, qIndex) => {
          const picked = answers[qIndex];
          const answered = picked !== undefined;
          return (
            <div
              key={item.q}
              className="bg-brand-hero-end border-brand-border-subtle flex flex-col justify-between rounded-2xl border p-3.5 sm:p-5"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-brand-action bg-brand-stat-card rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                    {item.topic}
                  </span>
                  <span className="font-plus-jakarta-sans text-brand-muted-text shrink-0 text-xs font-bold">
                    Q#{qIndex + 1}
                  </span>
                </div>
                <p className="text-brand-hero-dark mb-4 text-sm leading-snug font-bold sm:text-base">
                  {item.q}
                </p>
                <div className="mb-3 space-y-2">
                  {item.options.map((option, oIndex) => (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() => setAnswers((prev) => ({ ...prev, [qIndex]: oIndex }))}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs transition sm:px-3.5 sm:text-sm",
                        !answered
                          ? "hover:border-brand-action/60 text-brand-hero-dark border-brand-border-subtle bg-white font-medium"
                          : oIndex === item.ans
                            ? "border-2 border-emerald-500 bg-emerald-50 font-bold text-emerald-900"
                            : oIndex === picked
                              ? "border-2 border-red-400 bg-red-50 font-medium text-red-800"
                              : "border-brand-border-subtle text-brand-muted-text bg-neutral-50 opacity-60",
                      )}
                    >
                      <span className="font-plus-jakarta-sans bg-brand-live-features-bg flex size-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold">
                        {LETTERS[oIndex]}
                      </span>
                      <span>{option}</span>
                    </button>
                  ))}
                </div>
              </div>
              {answered ? (
                <div
                  role="status"
                  className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-900"
                >
                  <strong>
                    <Lightbulb
                      className="text-brand-action mr-1 inline-block size-3.5 align-[-0.2em]"
                      aria-hidden="true"
                    />
                    {t("explanation")}
                  </strong>{" "}
                  {item.exp}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="border-brand-border-subtle mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row">
        <div className="text-brand-hero-text text-center text-sm sm:text-left">
          {t("score")}{" "}
          <span className="font-plus-jakarta-sans text-brand-action text-lg font-extrabold">
            {score} / {questions.length}
          </span>
          <span className="text-brand-muted-text ml-2 text-xs">{t("more")}</span>
        </div>
        <a
          href="#checkout-section"
          className="bg-brand-action hover:bg-brand-action-hover w-full shrink-0 rounded-xl px-6 py-3 text-center text-sm font-bold text-white transition sm:w-auto"
        >
          {t("cta")}
          <ArrowRight className="ml-1.5 inline-block size-4 align-[-0.2em]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
