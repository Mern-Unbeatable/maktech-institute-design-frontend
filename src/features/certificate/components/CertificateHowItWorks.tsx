"use client";

import { Award, Hash, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

export interface CertificateHowItWorksProps {
  className?: string;
}

export function CertificateHowItWorks({ className }: CertificateHowItWorksProps) {
  const t = useTranslations("verifyCertificatePage");

  const steps = [
    {
      step: "01",
      icon: Hash,
      title: t("howItWorks.step1Title"),
      description: t("howItWorks.step1Desc"),
    },
    {
      step: "02",
      icon: ShieldCheck,
      title: t("howItWorks.step2Title"),
      description: t("howItWorks.step2Desc"),
    },
    {
      step: "03",
      icon: Award,
      title: t("howItWorks.step3Title"),
      description: t("howItWorks.step3Desc"),
    },
  ];

  return (
    <Section className={cn("bg-[#FAF8F5]", className)}>
      <Container>
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FD640F]/10 border border-[#FD640F]/20 text-[#FD640F] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="size-1.5 rounded-full bg-[#FD640F] animate-pulse" />
            {t("howItWorks.badge")}
          </div>
          <h2 className="font-manrope text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#121212] tracking-tight">
            {t("howItWorks.title")}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 font-plus-jakarta-sans leading-relaxed">
            {t("howItWorks.subtitle")}
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-white p-6 sm:p-8 border border-neutral-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="size-12 rounded-xl bg-[#FD640F]/10 text-[#FD640F] flex items-center justify-center shrink-0 border border-[#FD640F]/20"
                      aria-hidden="true"
                    >
                      <Icon className="size-6" />
                    </div>
                    <span className="font-manrope text-xl font-black text-neutral-300">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#121212] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="font-plus-jakarta-sans text-sm text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-2 text-xs font-semibold text-[#FD640F]">
                  <span className="size-1.5 rounded-full bg-[#FD640F]" />
                  <span>MakTech Standard Verification</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
