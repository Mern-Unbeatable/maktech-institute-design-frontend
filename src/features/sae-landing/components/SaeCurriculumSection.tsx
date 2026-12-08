"use client";

import { Check, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import type { SaeCurriculumDto } from "../types";
import { SaeSectionHeading } from "./SaeSectionHeading";

export interface SaeCurriculumSectionProps {
  data: SaeCurriculumDto;
  onOpenAdmission: () => void;
  onOpenDemo: () => void;
}

type CurriculumKey = SaeCurriculumDto["tabs"][number]["key"];

/**
 * Syllabus + enrollment card.
 * LAYOUT: White section → header row (heading left, department tabs right) → 12-col grid: left 8 cols syllabus panel
 * (title, subtitle, 2-col module list) · right 4 cols dark enroll card (badge, title, text, highlight list, 2 CTAs).
 */
export function SaeCurriculumSection({
  data,
  onOpenAdmission,
  onOpenDemo,
}: SaeCurriculumSectionProps) {
  const [activeKey, setActiveKey] = useState<CurriculumKey>("electrical");
  const department = data.departments[activeKey];

  return (
    <Section
      id="curriculum"
      className="border-brand-border-subtle border-y bg-white"
    >
      <Container className="font-plus-jakarta-sans">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SaeSectionHeading
            className="mb-0 max-w-2xl"
            eyebrow={data.eyebrow}
            title={data.title}
          />
          <div
            role="group"
            className="border-brand-border-subtle bg-brand-table-footer inline-flex gap-1 self-start rounded-2xl border p-1.5"
          >
            {data.tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-pressed={activeKey === tab.key}
                onClick={() => setActiveKey(tab.key)}
                className={cn(
                  "cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm",
                  activeKey === tab.key
                    ? "bg-brand-footer text-white"
                    : "text-brand-hero-dark hover:bg-white",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="border-brand-border-subtle bg-brand-hero-end rounded-2xl border p-6 sm:p-7 lg:col-span-8">
            <h3 className="font-manrope text-brand-hero-dark mb-1 text-lg font-bold sm:text-xl">
              {department.title}
            </h3>
            <p className="text-brand-muted-text mb-5 text-sm">
              {department.subtitle}
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {department.modules.map((module) => (
                <li
                  key={module}
                  className="border-brand-border-subtle text-brand-hero-dark flex items-start gap-2.5 rounded-xl border bg-white p-3.5 text-xs font-semibold sm:text-sm"
                >
                  <ChevronRight
                    className="text-brand-action mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{module}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="bg-brand-footer space-y-5 rounded-2xl p-6 text-white shadow-xl sm:p-7 lg:col-span-4">
            <Badge variant="action" className="font-bold">
              {data.enrollBadge}
            </Badge>
            <h3 className="font-manrope text-xl leading-snug font-bold sm:text-2xl">
              {data.enrollTitle}
            </h3>
            <p className="text-sm leading-relaxed text-white/80">
              {data.enrollDescription}
            </p>
            <ul className="space-y-2 text-sm text-white/90">
              {department.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <Check
                    className="text-brand-action mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-3 pt-1">
              <Button
                type="button"
                onClick={onOpenAdmission}
                className="w-full rounded-xl py-3.5 text-sm font-bold sm:text-base"
              >
                {data.primaryCta}
              </Button>
              <Button
                type="button"
                variant="darkOutline"
                onClick={onOpenDemo}
                className="w-full rounded-xl py-3 text-sm"
              >
                {data.secondaryCta}
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
