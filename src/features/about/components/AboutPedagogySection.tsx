"use client";

import {
  Award,
  Clock,
  GitFork,
  Lightbulb,
  MessageSquare,
  Wrench,
} from "lucide-react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { AboutPedagogyDataDto } from "../types";

export interface AboutPedagogySectionProps {
  data: AboutPedagogyDataDto;
  className?: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Wrench,
  Split: GitFork,
  Clock,
  Award,
  MessageSquare,
  Lightbulb,
};

export function AboutPedagogySection({
  data,
  className,
}: AboutPedagogySectionProps) {
  return (
    <Section className={cn("bg-[#FAF8F5] py-14 sm:py-20", className)}>
      <Container>
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FD640F]/10 border border-[#FD640F]/20 text-[#FD640F] text-xs font-bold uppercase tracking-wider mb-4">
            <span className="size-1.5 rounded-full bg-[#FD640F] animate-pulse" />
            {data.badge}
          </div>
          <h2 className="font-manrope text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#121212] tracking-tight">
            {data.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 font-plus-jakarta-sans leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 6 Feature Cards (3 columns x 2 rows) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {data.features.map((feature) => {
            const Icon = ICON_MAP[feature.iconName] ?? Wrench;
            return (
              <div
                key={feature.id}
                className="rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-8 border border-neutral-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="size-11 sm:size-12 rounded-[12px] bg-[#FFDBCD] text-[#FD640F] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Icon className="size-5 sm:size-6" />
                  </div>

                  <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#121212] mt-5 mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

