"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface EeeFaq {
  question: string;
  answer: string;
}

/** FAQ accordion; each row toggles independently and the first starts open. */
export function EeeFaqAccordion({ items }: { items: EeeFaq[] }) {
  const [open, setOpen] = useState<number[]>([0]);

  return (
    <div className="space-y-3.5">
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        return (
          <div
            key={item.question}
            className="border-brand-border-subtle overflow-hidden rounded-2xl border bg-white"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-body-${index}`}
                onClick={() =>
                  setOpen((prev) =>
                    prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
                  )
                }
                className={cn(
                  "text-brand-hero-dark hover:bg-brand-table-header flex w-full items-center justify-between gap-3 p-4 text-left text-sm font-bold transition sm:p-5 sm:text-base",
                  isOpen ? "bg-brand-table-header" : "bg-white",
                )}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    "text-brand-action size-4 shrink-0 transition-transform",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-body-${index}`}
              hidden={!isOpen}
              className="border-brand-border-subtle text-brand-hero-text border-t bg-white p-4 text-sm leading-relaxed sm:p-5 sm:text-base"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
