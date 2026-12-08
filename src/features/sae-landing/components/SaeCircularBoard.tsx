"use client";

import { CalendarClock, Check } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import type { SaeCircularBoardDto, SaeCircularCategory } from "../types";
import { SaeRichText } from "./SaeRichText";
import { SaeSectionHeading } from "./SaeSectionHeading";

export interface SaeCircularBoardProps {
  data: SaeCircularBoardDto;
  onOpenAdmission: () => void;
  onOpenDemo: () => void;
}

/**
 * Running circulars board with category tabs.
 * LAYOUT: Section (page-tone bg) → Container: header row (heading left, tab pills right; stacks on mobile) → 1/2/3-col card grid.
 * Card = org + category badge + meta rows + footer (status label + CTA button).
 */
export function SaeCircularBoard({
  data,
  onOpenAdmission,
  onOpenDemo,
}: SaeCircularBoardProps) {
  const [activeCategory, setActiveCategory] =
    useState<SaeCircularCategory>("ALL");

  const visibleCirculars = data.circulars.filter(
    (circular) =>
      activeCategory === "ALL" || circular.category === activeCategory,
  );

  return (
    <Section
      id="running-circulars"
      className="bg-brand-hero-end border-brand-border-subtle border-b"
    >
      <Container className="font-plus-jakarta-sans">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SaeSectionHeading
            className="mb-0 max-w-2xl"
            eyebrow={data.eyebrow}
            title={data.title}
            description={<SaeRichText segments={data.description} />}
          />
          <div
            role="group"
            className="border-brand-border-subtle inline-flex flex-wrap gap-1 self-start rounded-2xl border bg-white p-1.5 shadow-sm"
          >
            {data.tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-pressed={activeCategory === tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={cn(
                  "cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm",
                  activeCategory === tab.key
                    ? "bg-brand-footer text-white"
                    : "text-brand-hero-dark hover:bg-brand-table-footer",
                )}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCirculars.map((circular) => (
            <article
              key={circular.id}
              className={cn(
                "shadow-soft-card flex flex-col justify-between gap-4 rounded-2xl border bg-white p-5 sm:p-6",
                circular.saeOpen
                  ? "border-brand-action/60"
                  : "border-brand-border-subtle",
              )}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-manrope text-brand-hero-dark text-base leading-snug font-bold sm:text-lg">
                    {circular.org}
                  </h3>
                  <Badge
                    variant={circular.saeOpen ? "soft" : "default"}
                    className={cn(
                      "shrink-0 px-3 sm:text-xs",
                      !circular.saeOpen &&
                        "bg-brand-table-footer text-brand-hero-text font-bold",
                    )}
                  >
                    {circular.badge}
                  </Badge>
                </div>
                <dl className="text-brand-muted-text space-y-1.5 text-sm">
                  <div>
                    <dd>
                      {data.postsLabel}{" "}
                      <strong className="text-brand-hero-dark">
                        {circular.totalPosts}
                      </strong>
                    </dd>
                  </div>
                  <div>
                    <dd className="text-brand-hero-text">
                      {circular.departments}
                    </dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CalendarClock
                      className="text-brand-action size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <dd className="text-brand-hero-dark font-semibold">
                      {circular.deadline}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-brand-border-subtle flex items-center justify-between gap-3 border-t pt-4">
                {circular.saeOpen ? (
                  <>
                    <span className="text-brand-action flex items-center gap-1 text-xs font-bold">
                      <Check className="size-4" aria-hidden="true" />
                      {data.openLabel}
                    </span>
                    <Button
                      type="button"
                      onClick={onOpenAdmission}
                      className="rounded-xl px-4 py-2 text-xs font-bold"
                    >
                      {data.openCta}
                    </Button>
                  </>
                ) : (
                  <>
                    <span className="text-brand-muted-text text-xs font-semibold">
                      {data.infoLabel}
                    </span>
                    <Button
                      type="button"
                      variant="lightOutline"
                      onClick={onOpenDemo}
                      className="rounded-xl px-4 py-2 text-xs"
                    >
                      {data.infoCta}
                    </Button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
