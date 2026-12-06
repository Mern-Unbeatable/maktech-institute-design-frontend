import Image from "next/image";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { AffiliateHeroDataDto } from "../types";
import { AffiliateStepCard } from "./AffiliateStepCard";

export interface AffiliateHeroSectionProps {
  data: AffiliateHeroDataDto;
  className?: string;
}

export function AffiliateHeroSection({ data, className }: AffiliateHeroSectionProps) {
  const [step1, step2, step3] = data.steps;

  return (
    <Section as="section" className={cn("bg-[#FAF8F5] pt-10 sm:pt-16 pb-12 sm:pb-20", className)}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column (7 cols on lg): Heading, Subtitle & 3 Step Cards */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Heading with fluid responsive scale for all device breakpoints */}
            <h1 className="font-manrope text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[44px] font-bold text-[#1B1C1A] tracking-tight leading-[1.2] max-w-xl">
              {data.title}
            </h1>

            {/* Description */}
            <p className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-600 mt-4 leading-relaxed max-w-2xl">
              {data.description}
            </p>

            {/* 3 Step Cards */}
            <div className="mt-8 sm:mt-10">
              {/* Row 1: Step 01 & Step 02 in a 2-column grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {step1 && (
                  <AffiliateStepCard
                    stepNumber={step1.stepNumber}
                    title={step1.title}
                    description={step1.description}
                    iconName={step1.iconName}
                    className="h-full"
                  />
                )}
                {step2 && (
                  <AffiliateStepCard
                    stepNumber={step2.stepNumber}
                    title={step2.title}
                    description={step2.description}
                    iconName={step2.iconName}
                    className="h-full"
                  />
                )}
              </div>

              {/* Row 2: Step 03 spanning full width */}
              {step3 && (
                <div className="mt-4">
                  <AffiliateStepCard
                    stepNumber={step3.stepNumber}
                    title={step3.title}
                    description={step3.description}
                    iconName={step3.iconName}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Column (5 cols on lg): Large Rounded Hero Visual */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/5] rounded-[24px] sm:rounded-[28px] overflow-hidden border border-neutral-200/80 shadow-[0px_10px_35px_rgba(0,0,0,0.06)] bg-neutral-100">
              <Image
                src={data.imageSrc}
                alt={data.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 540px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

