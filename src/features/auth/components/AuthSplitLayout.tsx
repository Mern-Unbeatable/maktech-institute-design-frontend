"use client";

import Image from "next/image";
import type { ReactNode } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface AuthSplitLayoutProps {
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
  panelTitle: string;
  panelDescription: string;
  children: ReactNode;
  className?: string;
}

/**
 * Auth chrome: form-only on mobile/tablet; LMS image + form from `xl` up.
 */
export function AuthSplitLayout({
  imageSrc,
  imageAlt,
  imageClassName,
  panelTitle,
  panelDescription,
  children,
  className,
}: AuthSplitLayoutProps) {
  return (
    <main
      className={cn(
        "min-h-screen bg-[#FAF8F5] xl:grid xl:h-dvh xl:grid-cols-2 xl:overflow-hidden",
        className,
      )}
    >
      <aside className="relative hidden overflow-hidden xl:block xl:h-dvh">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          unoptimized
          sizes="(min-width: 1280px) 50vw, 100vw"
          className={cn("object-cover object-center", imageClassName)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B1C1A]/85 via-[#1B1C1A]/35 to-[#1B1C1A]/20" />
        <div className="relative z-10 flex h-full flex-col justify-between p-8 2xl:p-12">
          <Link
            href="/"
            className="inline-flex w-fit items-center rounded-2xl bg-white px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
            aria-label="MAKTECH Institute Home"
          >
            <BrandLogo className="h-16 w-auto shrink-0 object-contain" priority />
          </Link>
          <div className="max-w-md">
            <p className="font-manrope text-3xl font-extrabold leading-tight text-white 2xl:text-4xl">
              {panelTitle}
            </p>
            <p className="font-plus-jakarta-sans mt-3 text-sm leading-relaxed text-white/85 2xl:text-base">
              {panelDescription}
            </p>
          </div>
        </div>
      </aside>

      <section className="flex min-h-screen flex-col justify-center px-4 py-8 sm:px-8 xl:h-dvh xl:overflow-hidden xl:px-8 xl:py-4 2xl:px-12">
        <div className="mx-auto mb-6 flex w-full max-w-xl justify-center xl:hidden">
          <Link href="/" aria-label="MAKTECH Institute Home">
            <BrandLogo className="h-14 w-auto shrink-0 object-contain" priority />
          </Link>
        </div>
        <div className="mx-auto w-full max-w-xl">{children}</div>
      </section>
    </main>
  );
}
