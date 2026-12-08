"use client";

import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

import { Container } from "./Container";
import { Section } from "./Section";

export interface LocationMapSectionProps {
  /** Optional custom section eyebrow */
  eyebrow?: string;
  /** Optional custom section title */
  title?: string;
  /** Optional custom section subtitle */
  subtitle?: string;
  /** Optional custom office title */
  officeTitle?: string;
  /** Optional custom office description */
  officeSubtitle?: string;
  /** Optional custom address override */
  address?: string;
  /** Optional custom phone override */
  phone?: string;
  /** Optional custom email override */
  email?: string;
  /** Optional custom office hours override */
  hours?: string;
  /** Optional custom outer class name */
  className?: string;
}

export function LocationMapSection({
  eyebrow,
  title,
  subtitle,
  officeTitle,
  officeSubtitle,
  address,
  phone,
  email,
  hours,
  className,
}: LocationMapSectionProps) {
  const t = useTranslations("contactPage.location");

  const actualAddress = address ?? t("addressValue");
  const actualPhone = phone ?? t("phoneValue");
  const actualEmail = email ?? t("emailValue");
  const actualHours = hours ?? t("hoursValue");

  const googleMapsUrl = "https://maps.google.com/?q=Jamuna+Future+Park+Dhaka";
  const googleMapsDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Jamuna+Future+Park+Dhaka";

  // Google Maps embed URL centered at Progati Sarani / Jamuna Future Park
  const embedMapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.598345914614!2d90.4219448760239!3d23.81508828623755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c64c103a809e%3A0x6bec50ef6873bc1f!2sJamuna%20Future%20Park!5e0!3m2!1sen!2sbd!4v1714000000000!5m2!1sen!2sbd";

  return (
    <Section as="section" className={cn("py-12 sm:py-16 lg:py-20", className)}>
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFDBCD] text-[#A53C00] text-[11px] font-bold uppercase tracking-[1.5px] mb-3">
            <span>📍</span>
            <span>{eyebrow ?? t("eyebrow")}</span>
          </div>

          <h2 className="font-manrope text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1B1C1A] tracking-tight leading-tight">
            {title ?? t("title")}
          </h2>

          <p className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
            {subtitle ?? t("subtitle")}
          </p>
        </div>

        {/* Split Location Card Container */}
        <div className="rounded-[24px] overflow-hidden border border-neutral-200/90 shadow-[0px_4px_30px_rgba(0,0,0,0.06)] bg-white grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column (5 Cols): Office Details Card */}
          <div className="lg:col-span-5 bg-[#141414] p-6 sm:p-8 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden font-plus-jakarta-sans">
            {/* Subtle glow */}
            <div
              className="absolute -left-20 -bottom-20 size-[240px] rounded-full bg-orange-500/15 blur-[90px] pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* Badges */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                  {t("officeBadge")}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#A3A3A3]">
                  {t("division")}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-manrope text-2xl sm:text-[26px] font-bold text-white mt-4 tracking-tight leading-snug">
                {officeTitle ?? t("officeTitle")}
              </h3>
              <p className="text-xs sm:text-[13px] text-neutral-400 mt-2 leading-relaxed">
                {officeSubtitle ?? t("officeSubtitle")}
              </p>

              {/* Location Data Stack */}
              <div className="space-y-4 mt-7 text-xs sm:text-[13px]">
                {/* Physical Address */}
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-[8px] bg-white/[0.06] text-[#FD640F] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A3A3A3]">
                      {t("addressLabel")}
                    </p>
                    <p className="text-white font-medium mt-0.5 leading-snug">
                      {actualAddress}
                    </p>
                  </div>
                </div>

                {/* Direct Desk */}
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-[8px] bg-white/[0.06] text-[#FD640F] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A3A3A3]">
                      {t("phoneLabel")}
                    </p>
                    <a
                      href={`tel:${actualPhone.replace(/[^0-9+]/g, "")}`}
                      className="text-white font-medium hover:text-[#FD640F] transition-colors mt-0.5 block"
                    >
                      {actualPhone}
                    </a>
                  </div>
                </div>

                {/* Campus Communications */}
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-[8px] bg-white/[0.06] text-[#FD640F] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A3A3A3]">
                      {t("emailLabel")}
                    </p>
                    <a
                      href={`mailto:${actualEmail}`}
                      className="text-white font-medium hover:text-[#FD640F] transition-colors mt-0.5 block break-all"
                    >
                      {actualEmail}
                    </a>
                  </div>
                </div>

                {/* Walk-in Counseling Hours */}
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-[8px] bg-white/[0.06] text-[#FD640F] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A3A3A3]">
                      {t("hoursLabel")}
                    </p>
                    <p className="text-white font-medium mt-0.5 leading-snug">
                      {actualHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="flex items-center gap-3 pt-8 mt-6 border-t border-white/10 relative z-10 flex-wrap">
              <a
                href={`tel:${actualPhone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FD640F] hover:bg-[#e05609] active:scale-95 text-white px-5 py-2.5 text-xs sm:text-sm font-bold shadow-sm transition-all"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                <span>{t("callNow")}</span>
              </a>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-white/20 hover:bg-white/10 text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all"
              >
                <span>{t("openGoogleMaps")}</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column (7 Cols): Google Map with Overlays */}
          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[500px] w-full bg-neutral-100">
            {/* Interactive Google Map iframe */}
            <iframe
              title="MakTech Institute Location Map"
              src={embedMapUrl}
              className="w-full h-full min-h-[420px] sm:min-h-[500px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Custom Overlay Pin Badge (Center Floating) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
              <div className="rounded-full bg-[#1B1C1A]/95 text-white px-4 py-2 shadow-2xl border border-white/25 flex items-center gap-2.5 backdrop-blur-md">
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FD640F] opacity-75" />
                  <span className="relative inline-flex rounded-full size-2.5 bg-[#FD640F]" />
                </span>
                <span className="text-xs sm:text-[13px] font-bold whitespace-nowrap">
                  {t("mapBadge")}
                </span>
              </div>
            </div>

            {/* Custom Bottom Route Pill */}
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 rounded-[14px] bg-white/95 backdrop-blur-md p-3 sm:py-3 sm:px-4 shadow-lg border border-neutral-200/80 flex items-center justify-between gap-3 z-10 font-plus-jakarta-sans text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[#FD640F] text-sm shrink-0">📍</span>
                <span className="font-semibold text-[#1B1C1A] truncate">
                  {t("routePill")}
                </span>
              </div>

              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#FD640F] hover:text-[#e05609] shrink-0 transition-colors"
              >
                <span>{t("getLiveRoute")}</span>
                <Navigation className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
