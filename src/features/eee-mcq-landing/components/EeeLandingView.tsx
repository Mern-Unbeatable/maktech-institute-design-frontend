"use client";

import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  CircleCheck,
  CircleX,
  Clock,
  Eye,
  FolderOpen,
  Frown,
  Globe,
  Headset,
  Languages,
  ListChecks,
  MailCheck,
  MessagesSquare,
  Phone,
  Printer,
  Smartphone,
  SpellCheck,
  TriangleAlert,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { HeroBackground } from "@/features/home/components/HeroBackground";
import { Link } from "@/i18n/navigation";

import { useEeeOfferExpired } from "../useEeeOffer";
import { EeeCheckoutForm } from "./EeeCheckoutForm";
import { EeeCountdown } from "./EeeCountdown";
import { type EeeFaq, EeeFaqAccordion } from "./EeeFaqAccordion";
import { EeeSampleQuiz } from "./EeeSampleQuiz";
import { EeeSyllabus } from "./EeeSyllabus";

const NAV = [
  ["why", "#problem-section"],
  ["syllabus", "#syllabus-section"],
  ["quiz", "#mcq-demo-section"],
  ["results", "#transformation-section"],
  ["faq", "#faq-section"],
] as const;
const TRUST_ICONS = [MailCheck, Smartphone, Printer];
const PROBLEM_ICONS = [FolderOpen, Globe, Languages, Briefcase];
const STATS = [
  { value: "1,350+", icon: ListChecks },
  { value: "150", icon: MessagesSquare },
  { value: "200", icon: SpellCheck },
  { value: "198 × 2", icon: BookOpen },
];
const BOOK_STATS = [
  ["1,350+", "Core MCQs"],
  ["150", "Viva Q&A"],
  ["200", "Short Forms"],
];
const BOOK_EXAMS = ["BPDB", "PGCB", "DESCO", "DPDC", "PSC", "BUET"];
const ICON = "inline-block size-[1em] shrink-0 align-[-0.125em]";

const accent = (chunks: ReactNode) => <span className="text-brand-action">{chunks}</span>;

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-brand-action bg-brand-stat-card mb-3 inline-block rounded-full px-3.5 py-1 text-xs font-extrabold tracking-widest uppercase">
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">{title}</h2>
      {intro ? <p className="text-brand-hero-text mt-3 text-sm sm:text-base">{intro}</p> : null}
    </div>
  );
}

/**
 * EEE MCQ Question Bank landing page.
 * LAYOUT: Sticky offer bar → header → main [hero + 3D book, problems, cost of delay, syllabus + sample quiz,
 * before/after, checkout, FAQ]. The page renders the site footer below.
 */
export function EeeLandingView() {
  const t = useTranslations("eeeMcqPage");
  const locale = useLocale();
  const expired = useEeeOfferExpired();
  const faq = (t.raw("faq.items") as EeeFaq[]).map((item, index) =>
    expired && index === 1 ? (t.raw("expired.faq") as EeeFaq) : item,
  );
  const list = (key: string) => t.raw(key) as string[];
  const cards = (key: string) => t.raw(key) as { title: string; text: string }[];
  const trust = list("hero.trust");
  const stats = list("solution.stats");

  return (
    <div
      id="top"
      className="eee-landing bg-brand-hero-end text-brand-hero-dark selection:bg-brand-action overflow-x-clip antialiased selection:text-white [&_[id]]:scroll-mt-24 lg:[&_[id]]:scroll-mt-16"
    >
      <div className="bg-brand-hero-dark sticky top-0 z-40 border-b border-white/10 text-white shadow-md">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs sm:py-2.5 md:flex-nowrap md:gap-4 lg:text-sm">
          <div className="mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center sm:mx-0 sm:flex-nowrap sm:justify-start sm:text-left">
            {expired ? null : (
              <span className="bg-brand-action inline-flex shrink-0 animate-pulse items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide whitespace-nowrap text-white uppercase sm:text-xs">
                <Zap className={ICON} aria-hidden="true" />
                {t("bar.badge")}
              </span>
            )}
            <p className="leading-snug font-medium">
              {t.rich(expired ? "expired.barText" : "bar.text", {
                hl: (chunks) => <span className="text-brand-action font-bold">{chunks}</span>,
              })}
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            {expired ? null : (
              <div className="flex items-center gap-1.5 text-xs text-neutral-300">
                <Clock className={`text-brand-action ${ICON}`} aria-hidden="true" />
                <span>{t("bar.endsIn")}</span>
                <EeeCountdown />
              </div>
            )}
            <a
              href="#checkout-section"
              className="bg-brand-action hover:bg-brand-action-hover rounded-lg px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition"
            >
              {t("bar.cta")}
              <ArrowRight className={`ml-1.5 ${ICON}`} aria-hidden="true" />
            </a>
          </div>
        </Container>
      </div>

      <header className="border-brand-border-header bg-brand-header relative z-30 border-b">
        <Container className="flex min-h-16 items-center justify-between gap-2 py-2 sm:min-h-20 sm:gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/" className="flex shrink-0 items-center" aria-label={t("homeLabel")}>
              <BrandLogo className="h-12 w-auto sm:h-16 lg:h-20" priority />
            </Link>
            <p className="border-brand-border text-brand-primary/80 hidden max-w-36 border-l pl-3 text-xs leading-tight font-medium sm:block lg:hidden xl:block">
              {t("tagline")}
            </p>
          </div>

          <nav className="hidden items-center gap-5 text-sm font-semibold whitespace-nowrap lg:flex xl:gap-7">
            {NAV.map(([key, href]) => (
              <a key={key} href={href} className="hover:text-brand-primary transition">
                {t(`nav.${key}`)}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href="tel:01897669232"
              className="border-brand-border bg-brand-surface text-brand-primary hover:border-brand-primary/40 hidden items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition md:inline-flex lg:hidden xl:inline-flex"
            >
              <Phone className={ICON} aria-hidden="true" />
              01897-669232
            </a>
            <LanguageSwitcher
              variant="pill"
              className="max-sm:[&>button]:h-10 max-sm:[&>button]:gap-1 max-sm:[&>button]:px-2 max-sm:[&>button]:text-xs max-sm:[&>button>svg]:size-4 max-sm:[&>div]:left-auto max-sm:[&>div]:w-28"
            />
            <a
              href="#checkout-section"
              className="bg-brand-action hover:bg-brand-action-hover shadow-cta inline-block rounded-xl px-3 py-3 text-xs font-bold whitespace-nowrap text-white transition hover:-translate-y-0.5 sm:px-5 sm:text-sm"
            >
              {t(expired ? "expired.order" : "nav.order")}
            </a>
          </div>
        </Container>
      </header>

      <main>
        <section className="from-brand-hero-start to-brand-hero-end relative overflow-hidden bg-linear-to-b pt-8 pb-16 sm:pt-14 sm:pb-24">
          <HeroBackground />
          <Container className="relative z-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="text-center lg:col-span-7 lg:text-left">
                <div className="border-brand-border text-brand-primary mb-5 inline-flex items-center justify-center gap-2 rounded-2xl border bg-white/70 px-3.5 py-1.5 text-xs font-semibold sm:rounded-full sm:text-sm lg:justify-start">
                  <span className="bg-brand-action size-2 shrink-0 rounded-full" />
                  <span>{t("hero.audience")}</span>
                </div>

                <h1 className="mb-5 text-[28px] leading-[1.3] font-bold tracking-tight sm:text-4xl lg:text-[44px]">
                  {t.rich("hero.title", {
                    hl: (chunks) => (
                      <span className="text-brand-action decoration-brand-action/35 underline decoration-4 underline-offset-4">
                        {chunks}
                      </span>
                    ),
                  })}
                </h1>

                <p className="text-brand-hero-text mx-auto mb-6 max-w-2xl text-base leading-relaxed sm:text-lg lg:mx-0">
                  {t.rich("hero.intro", {
                    b: (chunks) => <strong className="text-brand-hero-dark">{chunks}</strong>,
                  })}
                </p>

                <div className="shadow-soft-card mx-auto mb-7 max-w-xl rounded-2xl border border-white bg-white p-3.5 sm:p-4 lg:mx-0">
                  <div className="mb-2.5 flex flex-wrap items-center justify-center gap-2 sm:justify-between">
                    <span className="text-brand-muted-text text-xs font-bold tracking-wider uppercase">
                      {t("hero.editions")}
                    </span>
                    <span className="bg-brand-stat-badge text-brand-primary rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap">
                      <CircleCheck className={`mr-1.5 ${ICON}`} aria-hidden="true" />
                      {t("hero.pages")}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="bg-brand-hero-end border-brand-border-subtle flex items-center gap-3 rounded-xl border p-2.5">
                      <div className="bg-brand-footer flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white">
                        EN
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold sm:text-sm">English Edition PDF</div>
                        <div className="text-brand-muted-text text-[11px]">{t("hero.enNote")}</div>
                      </div>
                    </div>
                    <div className="bg-brand-table-header border-brand-border flex items-center gap-3 rounded-xl border p-2.5">
                      <div className="bg-brand-action font-sans-bn flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white">
                        বাংলা
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold sm:text-sm">Bangla Edition PDF</div>
                        <div className="text-brand-muted-text text-[11px]">{t("hero.bnNote")}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap lg:justify-start">
                  <a
                    href="#checkout-section"
                    className="bg-brand-action hover:bg-brand-action-hover shadow-hero-cta animate-pulse-coral inline-flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 sm:w-auto sm:px-7 sm:text-lg"
                  >
                    <span>{t(expired ? "expired.heroCta" : "hero.cta")}</span>
                    <ArrowRight className={ICON} aria-hidden="true" />
                  </a>
                  <div className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white bg-white px-4 py-2.5 shadow-sm sm:w-auto">
                    <div>
                      {expired ? (
                        <div className="text-brand-muted-text text-[11px]">
                          {t("checkout.regular")}
                        </div>
                      ) : (
                        <div className="text-brand-muted-text text-[11px] line-through">
                          {t("hero.regular")}
                        </div>
                      )}
                      <div className="text-xl leading-none font-extrabold">
                        {expired ? (
                          t("expired.price")
                        ) : (
                          <>
                            {t("hero.price")}{" "}
                            <span className="text-brand-stat-accent text-xs font-semibold">
                              {t("hero.discount")}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-brand-hero-text flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium sm:text-sm lg:justify-start">
                  {TRUST_ICONS.map((Icon, index) => (
                    <span key={trust[index]} className="flex items-center gap-1.5">
                      <Icon className={`text-brand-action ${ICON}`} aria-hidden="true" />
                      {trust[index]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center justify-center pt-4 lg:col-span-5 lg:pt-0">
                <div className="relative mx-auto w-full max-w-[330px] pt-6 sm:max-w-[360px]">
                  <div className="bg-brand-primary border-brand-border absolute -top-6 right-1 z-20 rotate-3 rounded-2xl border px-3.5 py-2 text-center text-white shadow-lg sm:-right-5 lg:right-0 xl:-right-5">
                    <div className="text-brand-border text-[10px] font-bold tracking-widest uppercase">
                      2-in-1 Bundle
                    </div>
                    <div className="text-sm font-extrabold sm:text-base">EN + BN PDF</div>
                  </div>

                  <div className="eee-book-3d from-brand-footer-card via-brand-footer to-brand-primary shadow-eee-book mx-auto flex min-h-[395px] w-[275px] max-w-[calc(100%-1.5rem)] flex-col justify-between rounded-l-md rounded-r-2xl border border-white/10 bg-linear-to-br p-5 text-white select-none sm:min-h-[430px] sm:w-[305px] sm:p-6">
                    <div className="eee-book-spine" />
                    <div className="eee-book-pages" />
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                        <BrandLogo className="h-12 w-auto rounded-lg bg-white p-1" />
                        <span className="text-brand-action rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold whitespace-nowrap">
                          2026 EDITION
                        </span>
                      </div>
                      <div className="bg-brand-action/20 border-brand-action/40 text-brand-action mb-3 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-bold">
                        <Zap className={ICON} aria-hidden="true" />
                        EEE GOVT. JOB PREPARATION
                      </div>
                      <h2 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-[27px]">
                        EEE MCQ <br />
                        <span className="text-brand-action">QUESTION BANK</span>
                      </h2>
                      <p className="mt-2 text-xs font-medium text-neutral-300">
                        English & Bangla Edition • SAE & AE (Diploma & B.Sc.)
                      </p>
                    </div>

                    <div className="my-2 grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-black/30 p-3 text-center sm:gap-2">
                      {BOOK_STATS.map(([value, label], index) => (
                        <div key={label} className={index === 1 ? "border-x border-white/10" : ""}>
                          <div
                            className={`text-base font-extrabold sm:text-lg ${index === 1 ? "" : "text-brand-action"}`}
                          >
                            {value}
                          </div>
                          <div className="text-[10px] text-neutral-300">{label}</div>
                        </div>
                      ))}
                    </div>

                    <div>
                      <div className="mb-1.5 text-[10px] tracking-wider text-neutral-400 uppercase">
                        Targeted Job Exams:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {BOOK_EXAMS.map((exam) => (
                          <span
                            key={exam}
                            className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold"
                          >
                            {exam}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[10px] text-neutral-400">
                        <span>198 Pages • Clickable TOC</span>
                        <span className="text-brand-action font-bold">Instant PDF</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    <a
                      href="#mcq-demo-section"
                      className="text-brand-primary hover:bg-brand-table-header hover:border-brand-action border-brand-border inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2.5 text-xs font-bold shadow-sm transition sm:text-sm"
                    >
                      <Eye className={`text-brand-action ${ICON}`} aria-hidden="true" />
                      {t("hero.sample")}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section id="problem-section" className="py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow="P — THE REALITY CHECK"
              title={t.rich("problems.title", { hl: accent })}
              intro={t("problems.intro")}
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {cards("problems.items").map((item, index) => {
                const Icon = PROBLEM_ICONS[index] ?? FolderOpen;
                return (
                  <div
                    key={item.title}
                    className="hover:border-brand-action/40 border-brand-border-subtle rounded-2xl border bg-white p-5 shadow-sm transition sm:p-6"
                  >
                    <div className="bg-brand-stat-badge text-brand-action mb-4 flex size-12 items-center justify-center rounded-xl text-xl">
                      <Icon className={ICON} aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold sm:text-xl">{item.title}</h3>
                    <p className="text-brand-hero-text text-sm leading-relaxed sm:text-base">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="bg-brand-hero-dark relative overflow-hidden py-16 text-white sm:py-20">
          <div className="bg-brand-action/40 pointer-events-none absolute -top-36 -left-48 size-96 rounded-full blur-[150px]" />
          <div className="bg-brand-action/40 pointer-events-none absolute -right-48 -bottom-36 size-96 rounded-full blur-[150px]" />
          <Container className="relative z-10">
            <div className="bg-brand-footer-card/90 rounded-3xl border border-white/10 p-5 shadow-2xl sm:p-10 lg:p-12">
              <span className="text-brand-action bg-brand-action/15 mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-widest uppercase">
                <TriangleAlert className={ICON} aria-hidden="true" />A — AGITATE THE COST OF DELAY
              </span>
              <h2 className="mb-4 text-2xl leading-snug font-bold sm:text-3xl">
                {t.rich("cost.title", { hl: accent })}
              </h2>
              <p className="mb-5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                {t("cost.text")}
              </p>
              <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3 sm:text-sm">
                {cards("cost.items").map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <div className="text-brand-action mb-1 font-bold">
                      <X className={`mr-1.5 ${ICON}`} aria-hidden="true" />
                      {item.title}
                    </div>
                    <p className="text-neutral-300">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="syllabus-section" className="bg-brand-live-features-bg py-16 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="S — THE ULTIMATE SOLUTION"
              title={
                <>
                  {t("solution.title")}{" "}
                  <span className="text-brand-action">MAKTECH EEE MCQ Question Bank</span>
                </>
              }
              intro={t("solution.intro")}
            />
            <div className="mb-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {STATS.map(({ value, icon: Icon }, index) => (
                <div
                  key={value}
                  className="bg-brand-stat-card border-brand-border/50 rounded-2xl border p-4 text-center sm:p-5"
                >
                  <div className="bg-brand-stat-badge text-brand-action mx-auto mb-2.5 flex size-11 items-center justify-center rounded-xl text-lg">
                    <Icon className={ICON} aria-hidden="true" />
                  </div>
                  <div className="text-brand-action text-2xl font-extrabold sm:text-3xl">
                    {value}
                  </div>
                  <div className="text-brand-stat-accent mt-0.5 text-xs font-semibold sm:text-sm">
                    {stats[index]}
                  </div>
                </div>
              ))}
            </div>
            <EeeSyllabus />
            <EeeSampleQuiz key={locale} />
          </Container>
        </section>

        <section id="transformation-section" className="py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow="T — YOUR 15-DAY TRANSFORMATION" title={t("results.title")} />
            <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
              <div className="bg-brand-live-features-bg border-brand-border-subtle rounded-3xl border p-5 sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <span className="text-brand-hero-text flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
                    <Frown className={ICON} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-brand-muted-text text-xs font-bold tracking-wider uppercase">
                      BEFORE
                    </span>
                    <h3 className="text-lg font-bold text-neutral-700 sm:text-xl">
                      {t("results.beforeTitle")}
                    </h3>
                  </div>
                </div>
                <ul className="text-brand-hero-text space-y-4 text-sm sm:text-base">
                  {list("results.before").map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CircleX className={`mt-1 text-red-400 ${ICON}`} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="from-brand-footer-card via-brand-footer to-brand-primary border-brand-action/30 relative overflow-hidden rounded-3xl border bg-linear-to-br p-5 pt-8 text-white shadow-xl sm:p-8">
                <div className="bg-brand-action absolute top-0 right-0 rounded-bl-2xl px-3.5 py-1 text-[11px] font-bold">
                  EXAM READY
                </div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="bg-brand-action flex size-10 shrink-0 items-center justify-center rounded-full">
                    <Trophy className={ICON} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-brand-action text-xs font-bold tracking-wider uppercase">
                      AFTER (IN 15 DAYS)
                    </span>
                    <h3 className="text-lg font-bold sm:text-xl">{t("results.afterTitle")}</h3>
                  </div>
                </div>
                <ul className="space-y-4 text-sm text-neutral-200 sm:text-base">
                  {list("results.after").map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CircleCheck
                        className={`text-brand-action mt-1 ${ICON}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <section
          id="checkout-section"
          className="from-brand-hero-end to-brand-hero-start bg-linear-to-b py-16 sm:py-24"
        >
          <Container>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-brand-action border-brand-border mb-3 inline-block rounded-full border bg-white px-3.5 py-1 text-xs font-extrabold tracking-widest uppercase">
                A — INSTANT AUTOMATED DELIVERY
              </span>
              <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                {t.rich("checkout.title", { hl: accent })}
              </h2>
              <p className="text-brand-hero-text mt-2.5 text-sm sm:text-base">
                {t("checkout.intro")}
              </p>
            </div>

            <div className="shadow-soft-card border-brand-border-subtle grid grid-cols-1 overflow-hidden rounded-3xl border bg-white lg:grid-cols-12">
              <div className="from-brand-footer-card via-brand-footer to-brand-primary flex flex-col justify-between bg-linear-to-br p-5 text-white sm:p-8 lg:col-span-5">
                <div>
                  <div className="bg-brand-action/20 text-brand-action mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold">
                    <Zap className={ICON} aria-hidden="true" />
                    INSTANT DIGITAL DOWNLOAD
                  </div>
                  <h3 className="mb-2 text-xl leading-snug font-extrabold sm:text-2xl">
                    MAKTECH EEE MCQ Question Bank
                  </h3>
                  <p className="mb-6 text-xs text-neutral-300 sm:text-sm">
                    2026 Updated Edition • PDF Format (198 Pages Each)
                  </p>

                  <div className="space-y-3 border-y border-white/10 py-5 text-xs sm:text-sm">
                    {[...list("checkout.items"), t("checkout.bonus")].map((item, index) => (
                      <div key={item} className="flex items-center justify-between gap-3">
                        <span className="text-neutral-200">
                          <Check className={`text-brand-action mr-2 ${ICON}`} aria-hidden="true" />
                          {item}
                        </span>
                        {index === 3 ? (
                          <span className="text-brand-action shrink-0 text-xs font-bold">
                            FREE Bonus
                          </span>
                        ) : (
                          <span className="shrink-0 text-xs text-neutral-400">Included</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 space-y-2 text-sm">
                    {expired ? null : (
                      <>
                        <div className="flex justify-between gap-3 text-neutral-400">
                          <span>{t("checkout.regular")}</span>
                          <span className="whitespace-nowrap line-through">৳ 650.00</span>
                        </div>
                        <div className="text-brand-border flex justify-between gap-3">
                          <span>{t("checkout.discount")}</span>
                          <span className="whitespace-nowrap">- ৳ 451.00</span>
                        </div>
                      </>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-white/15 pt-3 text-lg font-extrabold sm:text-xl">
                      <span>{t("checkout.total")}</span>
                      <span className="text-brand-action text-2xl whitespace-nowrap">
                        {expired ? "৳ 650.00" : "৳ 199.00"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-neutral-300">
                  <div className="mb-1 font-bold text-white">
                    <Headset className={`text-brand-action mr-2 ${ICON}`} aria-hidden="true" />
                    {t("checkout.helpTitle")}
                  </div>
                  <p>
                    {t("checkout.helpText")}{" "}
                    <strong className="whitespace-nowrap text-white">01897-669232</strong>
                  </p>
                </div>
              </div>

              <div className="min-w-0 p-5 sm:p-8 lg:col-span-7 lg:p-10">
                <EeeCheckoutForm />
              </div>
            </div>
          </Container>
        </section>

        <section id="faq-section" className="py-16 sm:py-20">
          <Container>
            <div className="mb-10 text-center">
              <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>
              <h2 className="text-2xl font-bold sm:text-3xl">{t("faq.title")}</h2>
            </div>
            <EeeFaqAccordion items={faq} />
          </Container>
        </section>
      </main>
    </div>
  );
}
