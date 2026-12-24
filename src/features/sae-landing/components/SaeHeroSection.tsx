import { Check } from "lucide-react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import type { CountdownParts } from "../hooks/useCountdown";
import type {
  SaeDepartment,
  SaeDepartmentOptionDto,
  SaeFinderDto,
  SaeHeroDto,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";
import { SaeAdmissionFinder } from "./SaeAdmissionFinder";
import { SaeCountdownCells } from "./SaeCountdownCells";
import { SaeRichText } from "./SaeRichText";

export interface SaeHeroSectionProps {
  hero: SaeHeroDto;
  finder: SaeFinderDto;
  departments: SaeDepartmentOptionDto[];
  countdown: CountdownParts;
  finderDepartment: SaeDepartment;
  onFinderDepartmentChange: (department: SaeDepartment) => void;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
  /** Same path as the admission / free-demo registration form. */
  onSubmitRegistration: (
    values: SaeRegistrationSubmissionDto,
  ) => Promise<SaeRegistrationResponseDto>;
  /** Optional post-download hook for the finder CTA (PDF download is handled inside the finder). */
  onFinderSubmit?: () => void;
}

/**
 * Landing hero.
 * LAYOUT: Dark section with dot-grid + glow decor → 12-col grid: left 7 cols (status pill, h1, description, countdown card,
 * 2 CTAs, trust list, pattern strip) · right 5 cols (admission finder card); stacks on mobile.
 */
export function SaeHeroSection({
  hero,
  finder,
  departments,
  countdown,
  finderDepartment,
  onFinderDepartmentChange,
  onPrimaryCta,
  onSecondaryCta,
  onSubmitRegistration,
  onFinderSubmit,
}: SaeHeroSectionProps) {
  return (
    <Section className="bg-brand-footer relative overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(color-mix(in_srgb,var(--color-brand-action)_16%,transparent)_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="bg-brand-action/15 pointer-events-none absolute -top-24 -right-24 size-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-action/10 pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full blur-3xl"
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="font-plus-jakarta-sans space-y-6 lg:col-span-7">
          <div className="bg-brand-footer-card/90 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/90 sm:text-sm">
            <Badge variant="action" className="font-bold">
              {hero.statusBadge}
            </Badge>
            <span>
              <SaeRichText
                segments={hero.statusText}
                strongClassName="text-white"
              />
            </span>
          </div>

          <h1 className="font-manrope text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {hero.titleBefore}
            <span className="text-brand-action">{hero.titleHighlight}</span>
            {hero.titleAfter}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            <SaeRichText
              segments={hero.description}
              strongClassName="text-white"
            />
          </p>

          <div className="border-brand-action/40 bg-brand-footer-card/90 max-w-xl rounded-2xl border p-4 shadow-xl sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-white sm:text-base">
                {hero.countdown.title}
              </span>
              <Badge variant="action" className="font-bold">
                {hero.countdown.chip}
              </Badge>
            </div>
            <SaeCountdownCells
              variant="hero"
              parts={countdown}
              dayLabel={hero.countdown.dayLabel}
              hourLabel={hero.countdown.hourLabel}
              minLabel={hero.countdown.minLabel}
              secLabel={hero.countdown.secLabel}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={onPrimaryCta}
              className="w-full rounded-xl px-7 py-4 text-base font-bold sm:w-auto sm:text-lg"
            >
              {hero.primaryCta}
            </Button>
            <Button
              type="button"
              variant="darkOutline"
              onClick={onSecondaryCta}
              className="w-full rounded-xl px-7 py-4 text-base sm:w-auto sm:text-lg"
            >
              {hero.secondaryCta}
            </Button>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm text-white/80">
            {hero.trustItems.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check
                  className="text-brand-action size-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/10 pt-4">
            <p className="mb-2 text-xs font-semibold tracking-wide text-white/60 uppercase">
              {hero.patternLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {hero.patternItems.map((item) => (
                <span
                  key={item}
                  className="bg-brand-footer-card rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <SaeAdmissionFinder
            data={finder}
            departments={departments}
            department={finderDepartment}
            onDepartmentChange={onFinderDepartmentChange}
            onSubmitRegistration={onSubmitRegistration}
            onSubmit={onFinderSubmit}
          />
        </div>
      </Container>
    </Section>
  );
}
