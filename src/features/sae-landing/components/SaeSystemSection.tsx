import { Check } from "lucide-react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import type { SaeSystemDto } from "../types";
import { SaeSectionHeading } from "./SaeSectionHeading";

export interface SaeSystemSectionProps {
  data: SaeSystemDto;
}

/**
 * Step cards ("our system").
 * LAYOUT: Page-tone section → centered heading → 1/3-col cards (number tile, title, text, check-list);
 * a step with a `badge` is highlighted (orange border + floating badge).
 */
export function SaeSystemSection({ data }: SaeSystemSectionProps) {
  return (
    <Section id="system" className="bg-brand-hero-end">
      <Container className="font-plus-jakarta-sans">
        <div className="mx-auto max-w-6xl">
          <SaeSectionHeading
            align="center"
            eyebrow={data.eyebrow}
            title={data.title}
            description={data.subtitle}
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {data.steps.map((step) => (
              <article
                key={step.number}
                className={cn(
                  "shadow-soft-card relative rounded-2xl bg-white p-7",
                  step.badge
                    ? "border-brand-action border-2"
                    : "border-brand-border-subtle border",
                )}
              >
                {step.badge ? (
                  <Badge
                    variant="action"
                    className="absolute -top-3 right-5 font-bold"
                  >
                    {step.badge}
                  </Badge>
                ) : null}
                <div
                  className={cn(
                    "font-manrope mb-4 flex size-12 items-center justify-center rounded-xl text-xl font-bold",
                    step.badge
                      ? "bg-brand-action text-white"
                      : "bg-brand-footer text-brand-action",
                  )}
                >
                  {step.number}
                </div>
                <h3 className="font-manrope text-brand-hero-dark mb-2 text-lg font-bold sm:text-xl">
                  {step.title}
                </h3>
                <p className="text-brand-muted-text mb-4 text-sm leading-relaxed">
                  {step.description}
                </p>
                <ul className="text-brand-hero-text space-y-2 text-sm">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        className="text-brand-action mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
