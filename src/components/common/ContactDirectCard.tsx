"use client";

import { Clock, ExternalLink, Globe, Info, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface ContactDirectCardProps {
  className?: string;
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 1 0 0 3.32 1.66 1.66 0 0 0 0-3.32" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function ContactDirectCard({ className }: ContactDirectCardProps) {
  const t = useTranslations("contactPage.directInfo");

  const googleMapsUrl = "https://maps.google.com/?q=Jamuna+Future+Park+Dhaka";

  return (
    <div
      className={cn(
        "rounded-[20px] sm:rounded-[24px] bg-[#141414] p-6 sm:p-8 lg:p-9 text-white border border-neutral-800 shadow-[0px_4px_30px_rgba(0,0,0,0.20)] flex flex-col justify-between font-plus-jakarta-sans relative overflow-hidden",
        className,
      )}
    >
      {/* Subtle ambient warm glow in top-right */}
      <div
        className="absolute -right-20 -top-20 size-[220px] rounded-full bg-orange-500/15 blur-[80px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Title & Subtitle */}
        <h2 className="font-manrope text-2xl sm:text-[28px] font-bold text-white tracking-tight leading-snug">
          {t("title")}
        </h2>
        <p className="text-xs sm:text-[13px] text-neutral-400 mt-2 leading-relaxed">
          {t("subtitle")}
        </p>

        {/* Contact List */}
        <div className="space-y-3 mt-6 sm:mt-7">
          {/* Phone */}
          <div className="rounded-[14px] bg-white/[0.04] hover:bg-white/[0.07] border border-white/5 p-3.5 sm:p-4 flex items-start gap-3.5 transition-all">
            <div className="size-10 rounded-[10px] bg-[#FD640F]/15 text-[#FD640F] flex items-center justify-center shrink-0">
              <Phone className="size-4.5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-bold tracking-[1.5px] text-[#A3A3A3]">
                {t("phoneLabel")}
              </p>
              <a
                href={`tel:${t("phoneValue").replace(/[^0-9+]/g, "")}`}
                className="text-sm sm:text-base font-bold text-white hover:text-[#FD640F] transition-colors block mt-0.5 truncate"
              >
                {t("phoneValue")}
              </a>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                {t("phoneSub")}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="rounded-[14px] bg-white/[0.04] hover:bg-white/[0.07] border border-white/5 p-3.5 sm:p-4 flex items-start gap-3.5 transition-all">
            <div className="size-10 rounded-[10px] bg-[#FD640F]/15 text-[#FD640F] flex items-center justify-center shrink-0">
              <Mail className="size-4.5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-bold tracking-[1.5px] text-[#A3A3A3]">
                {t("emailLabel")}
              </p>
              <a
                href={`mailto:${t("emailValue")}`}
                className="text-xs sm:text-sm font-bold text-white hover:text-[#FD640F] transition-colors block mt-0.5 break-all"
              >
                {t("emailValue")}
              </a>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                {t("emailSub")}
              </p>
            </div>
          </div>

          {/* Office Address */}
          <div className="rounded-[14px] bg-white/[0.04] hover:bg-white/[0.07] border border-white/5 p-3.5 sm:p-4 flex items-start gap-3.5 transition-all">
            <div className="size-10 rounded-[10px] bg-[#FD640F]/15 text-[#FD640F] flex items-center justify-center shrink-0">
              <MapPin className="size-4.5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-bold tracking-[1.5px] text-[#A3A3A3]">
                {t("addressLabel")}
              </p>
              <p className="text-xs sm:text-[13px] font-semibold text-white mt-0.5 leading-snug">
                {t("addressValue")}
              </p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FD640F] hover:underline mt-1.5"
              >
                <span>{t("addressLink")}</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Office Hours */}
          <div className="rounded-[14px] bg-white/[0.04] hover:bg-white/[0.07] border border-white/5 p-3.5 sm:p-4 flex items-start gap-3.5 transition-all">
            <div className="size-10 rounded-[10px] bg-[#FD640F]/15 text-[#FD640F] flex items-center justify-center shrink-0">
              <Clock className="size-4.5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-bold tracking-[1.5px] text-[#A3A3A3]">
                {t("hoursLabel")}
              </p>
              <p className="text-xs sm:text-[13px] font-semibold text-white mt-0.5">
                {t("hoursValue")}
              </p>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                {t("hoursSub")}
              </p>
            </div>
          </div>
        </div>

        {/* Immediate Counseling Notice */}
        <div className="rounded-[12px] bg-white/[0.03] border border-white/5 p-3 sm:p-3.5 flex items-start gap-2.5 mt-5 text-xs text-neutral-400 leading-relaxed">
          <Info className="size-4 text-[#FD640F] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t("notice")}</span>
        </div>
      </div>

      {/* Social Hubs */}
      <div className="pt-6 mt-6 border-t border-white/10 relative z-10">
        <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A3A3A3] mb-3">
          {t("socialHeading")}
        </p>
        <div className="flex items-center gap-2.5">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="size-9 rounded-full bg-white/[0.06] hover:bg-[#FD640F] text-neutral-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
          >
            <FacebookIcon className="size-4" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="size-9 rounded-full bg-white/[0.06] hover:bg-[#FD640F] text-neutral-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="size-9 rounded-full bg-white/[0.06] hover:bg-[#FD640F] text-neutral-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
          >
            <YouTubeIcon className="size-4" />
          </a>
          <Link
            href="/"
            aria-label="Website"
            className="size-9 rounded-full bg-white/[0.06] hover:bg-[#FD640F] text-neutral-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
          >
            <Globe className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
