import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { MOCK_PARTNERS } from "../mocks/partnershipData";
import type { PartnerDto } from "../types/partnership";

export interface PartnershipSectionProps {
  id?: string;
  partners?: PartnerDto[];
  className?: string;
}

/**
 * Partnership / clients logo-name grid.
 *
 * LAYOUT (reference image, project colors):
 * - Surface: brand live-features cream `#F3F0EC`
 * - Header: centered eyebrow + title + description
 * - Grid: 2 / 3 / 4 columns of muted partner name tiles
 */
export function PartnershipSection({
  id = "partnership-section",
  partners = MOCK_PARTNERS,
  className,
}: PartnershipSectionProps) {
  const t = useTranslations("partnership");

  return (
    <Section
      id={id}
      as="section"
      className={cn("bg-brand-live-features-bg py-16 sm:py-20 lg:py-24", className)}
    >
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="font-plus-jakarta-sans text-xs font-bold tracking-[0.12em] text-brand-action uppercase sm:text-sm">
            {t("eyebrow")}
          </span>
          <h2 className="font-manrope mt-3 text-2xl font-bold tracking-tight text-brand-hero-dark sm:text-3xl lg:text-[40px] lg:leading-[1.2]">
            {t("title")}
          </h2>
          <p className="font-plus-jakarta-sans mt-3 max-w-[640px] text-sm leading-relaxed text-brand-hero-text sm:mt-4 sm:text-base">
            {t("description")}
          </p>
        </div>

        <ul
          className="mt-10 grid list-none grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-5"
          aria-label={t("listAria")}
        >
          {partners.map((partner) => (
            <li key={partner.id}>
              <div className="flex h-20 items-center justify-center rounded-[12px] border border-brand-border-subtle bg-brand-white px-4 sm:h-24 sm:rounded-[14px] sm:px-5">
                <span className="font-manrope text-center text-sm font-semibold tracking-tight text-neutral-700 sm:text-base">
                  {partner.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
