import { useTranslations } from "next-intl";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { FooterBrandReveal } from "@/components/layout/FooterBrandReveal";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface FooterProps {
  className?: string;
}

/**
 * Social media vector icons matching Figma footer specifications.
 */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 1 0 0 3.32 1.66 1.66 0 0 0 0-3.32" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const COURSES_COL_1 = [
  { href: "/courses?category=web-development", labelKey: "courses.webDev" },
  { href: "/courses?category=mobile-app-development", labelKey: "courses.mobileApp" },
  { href: "/courses?category=ai-data-science", labelKey: "courses.aiDataScience" },
  { href: "/courses?category=digital-marketing", labelKey: "courses.digitalMarketing" },
  { href: "/courses?category=graphic-design", labelKey: "courses.graphicDesign" },
  { href: "/courses?category=video-editing", labelKey: "courses.videoEditing" },
  { href: "/courses?category=cyber-security", labelKey: "courses.cyberSecurity" },
  { href: "/courses?category=networking-it-support", labelKey: "courses.networking" },
] as const;

const COURSES_COL_2 = [
  { href: "/courses?category=stem-for-kids", labelKey: "courses.stemForKids" },
  { href: "/courses?category=ielts", labelKey: "courses.ielts" },
  { href: "/courses?category=industrial-automation", labelKey: "courses.industrialAutomation" },
  { href: "/courses?category=iot-robotics", labelKey: "courses.iotRobotics" },
  { href: "/courses?category=govt-job-coaching", labelKey: "courses.govtJobCoaching" },
  { href: "/courses?category=ict", labelKey: "courses.ict" },
  { href: "/courses?category=ui-ux-design", labelKey: "courses.uiUxDesign" },
  { href: "/courses?category=business-freelancing", labelKey: "courses.businessFreelancing" },
] as const;

const ALL_COURSES = [...COURSES_COL_1, ...COURSES_COL_2] as const;

const COMPANY_LINKS = [
  { href: "/about", labelKey: "company.aboutUs" },
  { href: "/instructor", labelKey: "company.becomeInstructor" },
  { href: "/contact", labelKey: "company.contacts" },
  { href: "/affiliate", labelKey: "company.affiliate" },
  { href: "/sae-admission", labelKey: "company.saeAdmission" },
  { href: "/eee-mcq-question-bank", labelKey: "company.eeeMcq" },
] as const;

const SUPPORT_LINKS = [
  { href: "/certificate/verify", labelKey: "support.verifyCertificate" },
  { href: "/help", labelKey: "support.helpCenter" },
] as const;

const LEGAL_LINKS = [
  { href: "/terms", labelKey: "legal.terms" },
  { href: "/privacy", labelKey: "legal.privacy" },
  { href: "/sub-processors", labelKey: "legal.subProcessors" },
] as const;

const headingClass =
  "font-manrope text-sm font-medium text-white sm:text-base lg:text-xl";
const linkClass =
  "font-plus-jakarta-sans text-xs font-medium text-neutral-400 transition-colors hover:text-brand-action sm:text-sm lg:text-base";
const socialTileClass =
  "flex size-10 items-center justify-center rounded-lg border border-white/5 bg-[#3a3a3a] text-white transition-all duration-200 hover:bg-brand-action";

/**
 * Production Footer — Institute link structure with MakTech dark + orange glow palette.
 *
 * LAYOUT ANATOMY:
 * - Outer: Dark `#1C1C1C` (`bg-brand-footer`), relative overflow-hidden.
 * - Brand card: `#2A2A2A` surface with logo, social tiles, tagline + copyright.
 * - Nav columns: white headings, neutral-400 links → brand-action hover.
 * - Brand Reveal: GSAP "MAKTECH INSTITUTE" wordmark over bottom orange radial glow.
 */
export function Footer({ className }: FooterProps) {
  const t = useTranslations("footer");

  return (
    <footer
      id="site-footer"
      className={cn(
        "relative w-full overflow-hidden bg-[#1c1c1c] pt-10 transition-colors",
        className,
      )}
    >
      <Container className="relative z-10 flex flex-col gap-9 pb-4">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start md:gap-4 lg:gap-8">
          {/* Brand card */}
          <div className="flex w-full shrink-0 flex-col md:w-52 lg:w-72 xl:w-80">
            <div className="rounded-2xl border border-white/10 bg-[#2a2a2a] p-5 sm:p-6">
              <Link href="/" className="inline-flex" aria-label="MAKTECH Institute Home">
                <BrandLogo className="h-12 w-auto sm:h-14 lg:h-16" />
              </Link>

              <div className="mt-5 flex items-center gap-3 sm:mt-6">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("social.linkedin")}
                  className={socialTileClass}
                >
                  <LinkedInIcon className="size-4.5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("social.instagram")}
                  className={socialTileClass}
                >
                  <InstagramIcon className="size-4.5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("social.facebook")}
                  className={socialTileClass}
                >
                  <FacebookIcon className="size-4.5" />
                </a>
              </div>

              <p className="font-plus-jakarta-sans mt-5 text-sm leading-relaxed text-neutral-400">
                {t("tagline")}
              </p>
            </div>
            <p className="font-plus-jakarta-sans mt-4 text-sm text-neutral-400">{t("copyright")}</p>
          </div>

          {/* Mobile Navigation */}
          <div
            className="grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-10 md:hidden"
            aria-label="Mobile Footer Navigation"
          >
            <div className="flex flex-col gap-3">
              <h3 className={headingClass}>{t("coursesHeading")}</h3>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {ALL_COURSES.map((course) => (
                  <li key={course.href}>
                    <Link href={course.href} className={linkClass}>
                      {t(course.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6">
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <h3 className={headingClass}>{t("companyHeading")}</h3>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {COMPANY_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5 sm:gap-3">
                <h3 className={headingClass}>{t("supportHeading")}</h3>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {SUPPORT_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5 sm:gap-3">
                <h3 className={headingClass}>{t("legalHeading")}</h3>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {LEGAL_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div
            className="hidden flex-1 justify-between gap-2.5 md:flex lg:gap-6"
            aria-label="Footer Navigation"
          >
            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className={headingClass}>{t("coursesHeading")}</h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {COURSES_COL_1.map((course) => (
                  <li key={course.href}>
                    <Link href={course.href} className={cn(linkClass, "leading-snug")}>
                      {t(course.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 lg:gap-4">
              <div className="h-5 lg:h-7" aria-hidden="true" />
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {COURSES_COL_2.map((course) => (
                  <li key={course.href}>
                    <Link href={course.href} className={cn(linkClass, "leading-snug")}>
                      {t(course.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className={headingClass}>{t("companyHeading")}</h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={cn(linkClass, "leading-snug")}>
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className={headingClass}>{t("supportHeading")}</h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={cn(linkClass, "leading-snug")}>
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className={headingClass}>{t("legalHeading")}</h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={cn(linkClass, "leading-snug")}>
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>

      <FooterBrandReveal />
    </footer>
  );
}
