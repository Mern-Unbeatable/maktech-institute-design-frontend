"use client";

import { Terminal } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { AboutStoryDataDto } from "../types";

export interface AboutStorySectionProps {
  data: AboutStoryDataDto;
  className?: string;
}

export function AboutStorySection({ data, className }: AboutStorySectionProps) {
  return (
    <Section
      id="our-story"
      className={cn("bg-[#FAF8F5] py-14 sm:py-24", className)}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column (6 cols): Visual + Floating Terracotta Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-[24px] sm:rounded-[28px] shadow-lg border border-neutral-200/80 bg-neutral-100">
              <Image
                src={data.imageSrc}
                alt={data.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>

            {/* Floating Deep Terracotta Card */}
            <div className="absolute -bottom-4 right-2 sm:bottom-6 sm:right-6 max-w-[230px] sm:max-w-[250px] rounded-[18px] bg-[#A83800] text-white p-4 sm:p-5 shadow-2xl border border-white/15 z-10 font-plus-jakarta-sans">
              <div
                className="size-9 rounded-lg bg-white/15 flex items-center justify-center text-white"
                aria-hidden="true"
              >
                <Terminal className="size-4.5" />
              </div>
              <h4 className="font-manrope text-sm sm:text-base font-bold text-white mt-2.5 leading-snug">
                {data.floatingCardTitle}
              </h4>
              <p className="text-xs text-white/80 mt-1 leading-relaxed">
                {data.floatingCardDesc}
              </p>
            </div>
          </div>

          {/* Right Column (6 cols): Story Content + Founder Quote */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FD640F]/10 border border-[#FD640F]/20 text-[#FD640F] text-xs font-bold uppercase tracking-wider mb-4 w-fit">
              <span className="size-1.5 rounded-full bg-[#FD640F] animate-pulse" />
              {data.badge}
            </div>

            {/* Title */}
            <h2 className="font-manrope text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#121212] tracking-tight leading-[1.22]">
              {data.title}
            </h2>

            {/* Narrative Description */}
            <p className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-600 leading-relaxed mt-4 whitespace-pre-line">
              {data.description}
            </p>

            {/* Founder Quote Card */}
            <div className="mt-6 sm:mt-8 rounded-2xl bg-[#FFEDE4]/60 p-5 sm:p-6 border-l-4 border-[#FD640F]">
              <blockquote className="font-manrope text-base sm:text-lg font-bold text-[#121212] italic leading-snug">
                &ldquo;{data.quote}&rdquo;
              </blockquote>
              <cite className="not-italic text-[11px] sm:text-xs font-bold text-neutral-500 uppercase tracking-wider mt-2.5 block font-plus-jakarta-sans">
                {data.author}
              </cite>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

