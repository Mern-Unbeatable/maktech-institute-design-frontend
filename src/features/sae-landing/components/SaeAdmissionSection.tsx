import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";

import type {
  SaeAdmissionDto,
  SaeDepartment,
  SaeDepartmentOptionDto,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";
import { SaeRegistrationForm } from "./SaeRegistrationForm";

export interface SaeAdmissionSectionProps {
  data: SaeAdmissionDto;
  departments: SaeDepartmentOptionDto[];
  defaultDepartment: SaeDepartment;
  onSubmit: (
    values: SaeRegistrationSubmissionDto,
  ) => Promise<SaeRegistrationResponseDto>;
}

/**
 * Final admission CTA.
 * LAYOUT: Dark section → narrow (`max-w-6xl`) 12-col grid: left 6 cols (badge pill, h2, text, contact card with 2 label/value rows)
 * · right 6 cols white form card (title, subtitle, registration form); stacks on mobile.
 */
export function SaeAdmissionSection({
  data,
  departments,
  defaultDepartment,
  onSubmit,
}: SaeAdmissionSectionProps) {
  return (
    <Section
      id="admission-section"
      className="bg-brand-footer relative overflow-hidden text-white"
    >
      <Container className="font-plus-jakarta-sans relative">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="bg-brand-action/20 text-brand-action border-brand-action/40 inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold sm:text-sm">
              {data.badge}
            </div>
            <h2 className="font-manrope text-3xl leading-tight font-bold sm:text-4xl">
              {data.titleBefore}
              <span className="text-brand-action">{data.titleHighlight}</span>
              {data.titleAfter}
            </h2>
            <p className="text-base leading-relaxed text-white/80 sm:text-lg">
              {data.description}
            </p>

            <div className="bg-brand-footer-card space-y-3 rounded-2xl border border-white/10 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-white/60">{data.phoneLabel}</span>
                <span className="text-brand-action font-bold">{data.phone}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-white/60">{data.supportLabel}</span>
                <span className="text-white/80">{data.supportHours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="text-brand-hero-dark rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
              <h3 className="font-manrope text-brand-hero-dark mb-1 text-xl font-bold sm:text-2xl">
                {data.formTitle}
              </h3>
              <p className="text-brand-muted-text mb-6 text-sm">
                {data.formSubtitle}
              </p>
              <SaeRegistrationForm
                mode="inline"
                data={data.form}
                departments={departments}
                defaultDepartment={defaultDepartment}
                onSubmit={onSubmit}
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
