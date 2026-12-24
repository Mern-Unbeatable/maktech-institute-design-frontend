"use client";

import { Minus, Plus, ShieldCheck } from "lucide-react";
import { useId, useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import type { SaeFaqDto } from "../types";
import { SaeRichText } from "./SaeRichText";

export interface SaeFaqSectionProps {
  data: SaeFaqDto;
}

/**
 * Guarantee banner + FAQ accordion (one item open at a time, all closed initially).
 * LAYOUT: White section → narrow (`max-w-4xl`) column: soft-orange banner (icon tile + text) → centered heading
 * → stacked bordered accordion rows (question button + plus/minus, answer panel below).
 */
export function SaeFaqSection({ data }: SaeFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <Section
      id="faq"
      className="border-brand-border-subtle border-t bg-white"
    >
      <Container className="font-plus-jakarta-sans">
        <div className="mx-auto max-w-4xl">
          <div className="border-brand-action/30 bg-brand-table-header mb-14 flex flex-col items-start gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="bg-brand-action flex size-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md">
              <ShieldCheck className="size-7" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-manrope text-brand-hero-dark mb-1 text-lg font-bold sm:text-xl">
                {data.guaranteeTitle}
              </h3>
              <p className="text-brand-hero-text text-sm leading-relaxed sm:text-base">
                <SaeRichText
                  segments={data.guaranteeDescription}
                  strongClassName="text-brand-hero-dark"
                />
              </p>
            </div>
          </div>

          <div className="mb-8 space-y-2 text-center">
            <h2 className="font-manrope text-brand-hero-dark text-2xl font-bold sm:text-3xl">
              {data.title}
            </h2>
            <p className="text-brand-muted-text text-sm sm:text-base">
              {data.subtitle}
            </p>
          </div>

          <div className="space-y-3">
            {data.items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;
              return (
                <div
                  key={item.question}
                  className="border-brand-border-subtle overflow-hidden rounded-2xl border"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className={cn(
                        "text-brand-hero-dark hover:bg-brand-table-footer flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold transition-colors sm:text-base",
                        isOpen ? "bg-brand-table-footer" : "bg-brand-hero-end",
                      )}
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <Minus
                          className="text-brand-action size-5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="text-brand-action size-5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </h3>
                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-brand-border-subtle text-brand-muted-text border-t bg-white px-6 py-4 text-sm leading-relaxed sm:text-base"
                    >
                      <SaeRichText
                        segments={item.answer}
                        strongClassName="text-brand-hero-dark"
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
