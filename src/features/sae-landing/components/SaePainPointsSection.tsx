import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/Button";

import type { SaePainPointsDto } from "../types";
import { SaeSectionHeading } from "./SaeSectionHeading";

export interface SaePainPointsSectionProps {
  data: SaePainPointsDto;
  onOpenDemo: () => void;
}

/**
 * Pain-point grid + dark callout.
 * LAYOUT: White section → centered heading → 1/2/3-col cards (number tile left, title + text right) → dark callout
 * with orange left border (text left, CTA right; stacks on mobile).
 */
export function SaePainPointsSection({
  data,
  onOpenDemo,
}: SaePainPointsSectionProps) {
  return (
    <Section
      id="pain-points"
      className="border-brand-border-subtle border-b bg-white"
    >
      <Container className="font-plus-jakarta-sans">
        <div className="mx-auto max-w-6xl">
          <SaeSectionHeading
            align="center"
            eyebrow={data.eyebrow}
            title={data.title}
            description={data.subtitle}
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item) => (
              <div
                key={item.number}
                className="border-brand-border-subtle bg-brand-hero-end hover:border-brand-action/50 flex gap-4 rounded-2xl border p-6 transition-colors"
              >
                <div className="bg-brand-footer text-brand-action font-manrope flex size-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold">
                  {item.number}
                </div>
                <div>
                  <h3 className="font-manrope text-brand-hero-dark mb-1.5 text-base font-bold sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-brand-muted-text text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-brand-action bg-brand-footer mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border-l-4 p-6 text-white sm:p-8 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-brand-action mb-1 text-xs font-bold tracking-wider uppercase">
                {data.calloutEyebrow}
              </p>
              <h3 className="font-manrope text-xl leading-snug font-bold sm:text-2xl">
                {data.calloutTitle}
              </h3>
            </div>
            <Button
              type="button"
              onClick={onOpenDemo}
              className="w-full shrink-0 rounded-xl px-7 py-3.5 text-sm font-bold sm:text-base md:w-auto"
            >
              {data.calloutCta}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
