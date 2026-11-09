import Image from "next/image";
import { useTranslations } from "next-intl";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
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

/**
 * Course links definition for clean desktop / mobile rendering.
 */
const COURSES_COL_1 = [
  { href: "/courses?category=web-development", labelKey: "courses.webDev" },
  { href: "/courses?category=mobile-app-development", labelKey: "courses.mobileApp" },
  { href: "/courses?category=digital-marketing", labelKey: "courses.digitalMarketing" },
  { href: "/courses?category=ai-data-science", labelKey: "courses.aiDataScience" },
  { href: "/courses?category=graphic-design", labelKey: "courses.graphicDesign" },
] as const;

const COURSES_COL_2 = [
  { href: "/courses?category=video-editing", labelKey: "courses.videoEditing" },
  { href: "/courses?category=cyber-security", labelKey: "courses.cyberSecurity" },
  { href: "/courses?category=networking-it-support", labelKey: "courses.networking" },
  { href: "/courses?category=industrial-automation", labelKey: "courses.industrialAutomation" },
] as const;

const ALL_COURSES = [...COURSES_COL_1, ...COURSES_COL_2] as const;

const COMPANY_LINKS = [
  { href: "/about", labelKey: "company.aboutUs" },
  { href: "/instructor", labelKey: "company.becomeInstructor" },
  { href: "/contact", labelKey: "company.contacts" },
  { href: "/affiliate", labelKey: "company.affiliate" },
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

/**
 * 16 Showcase Artwork items matching the 16 thumbnail placeholders in the Figma footer design.
 */
interface ShowcaseItem {
  id: string;
  label: string;
  src: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  { id: "showcase-1", label: "Web Development Coding", src: "/showcase/showcase-1.jpg" },
  { id: "showcase-2", label: "Student Team Collaboration", src: "/showcase/showcase-2.jpg" },
  { id: "showcase-3", label: "Mobile App Development", src: "/showcase/showcase-3.jpg" },
  { id: "showcase-4", label: "Digital Marketing Analytics", src: "/showcase/showcase-4.jpg" },
  { id: "showcase-5", label: "Graphic & UI Design", src: "/showcase/showcase-5.jpg" },
  { id: "showcase-6", label: "Video Editing Production", src: "/showcase/showcase-6.jpg" },
  { id: "showcase-7", label: "Cyber Security Operations", src: "/showcase/showcase-7.jpg" },
  { id: "showcase-8", label: "AI & Robotics Engineering", src: "/showcase/showcase-8.jpg" },
  { id: "showcase-9", label: "Expert Mentor Guidance", src: "/showcase/showcase-9.jpg" },
  { id: "showcase-10", label: "UI/UX Prototype Testing", src: "/showcase/showcase-10.jpg" },
  { id: "showcase-11", label: "Data Science & Machine Learning", src: "/showcase/showcase-11.jpg" },
  {
    id: "showcase-12",
    label: "Software Engineering Workstation",
    src: "/showcase/showcase-12.jpg",
  },
  { id: "showcase-13", label: "Creative Media & Strategy", src: "/showcase/showcase-13.jpg" },
  {
    id: "showcase-14",
    label: "Network Infrastructure & IT Support",
    src: "/showcase/showcase-14.jpg",
  },
  { id: "showcase-15", label: "Student Presentation & Demo", src: "/showcase/showcase-15.jpg" },
  { id: "showcase-16", label: "Industrial Automation Circuits", src: "/showcase/showcase-16.jpg" },
];

/**
 * Production Footer component translated directly from Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Outer: Background #F8F2E9 (`bg-brand-footer`), py-10, bounding content in standard Tailwind Container.
 * - Top Row:
 *   - Column 1: MAKTECH Institute Logo, tagline, and Social Links (LinkedIn, Instagram, Facebook).
 *   - Desktop Navigation (>= lg):
 *     - Courses Part 1 (5 items)
 *     - Courses Part 2 (4 items, visually aligned with Courses 1)
 *     - Company (4 items)
 *     - Support (2 items)
 *     - Legal (3 items)
 *   - Mobile/Tablet Navigation (< lg):
 *     - Column 1: Courses heading with all 9 courses.
 *     - Column 2: Company, Support, and Legal neatly stacked with equal vertical balance.
 * - Bottom Row:
 *   - 16-card responsive wrapping showcase strip with smooth hover scale and no horizontal overflow.
 */
export function Footer({ className }: FooterProps) {
  const t = useTranslations("footer");

  return (
    <footer className={cn("w-full bg-[#F8F2E9] py-10 transition-colors", className)}>
      <Container className="flex flex-col gap-9">
        {/* Top Navigation Row */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start md:gap-4 lg:gap-8">
          {/* Brand Info Column */}
          <div className="flex w-full shrink-0 flex-col gap-4 sm:gap-5 md:w-44 md:gap-5 lg:w-64 lg:gap-7 xl:w-72">
            <div className="flex flex-col items-start gap-3 sm:gap-4">
              <Link href="/" className="inline-flex" aria-label="MAKTECH Institute Home">
                <BrandLogo className="h-12 w-auto sm:h-14 md:h-14 lg:h-20" />
              </Link>
              <p className="font-plus-jakarta-sans text-xs leading-5 text-zinc-800">
                {t("tagline")}
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 sm:gap-5 md:gap-4 lg:gap-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("social.linkedin")}
                className="hover:text-brand-action text-zinc-800 transition-colors"
              >
                <LinkedInIcon className="size-4.5 lg:size-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("social.instagram")}
                className="hover:text-brand-action text-zinc-800 transition-colors"
              >
                <InstagramIcon className="size-4.5 lg:size-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("social.facebook")}
                className="hover:text-brand-action text-zinc-800 transition-colors"
              >
                <FacebookIcon className="size-4.5 lg:size-5" />
              </a>
            </div>
          </div>

          {/* Mobile Navigation Layout (< md): 2 balanced, readable columns */}
          <div
            className="grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-10 md:hidden"
            aria-label="Mobile Footer Navigation"
          >
            {/* Left Column: All Courses under a single clear heading */}
            <div className="flex flex-col gap-3">
              <h3 className="font-manrope text-sm font-bold text-neutral-700 sm:text-base">
                {t("coursesHeading")}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 sm:gap-2.5">
                {ALL_COURSES.map((course) => (
                  <li key={course.href}>
                    <Link
                      href={course.href}
                      className="font-plus-jakarta-sans hover:text-brand-action text-xs font-medium text-neutral-800 transition-colors sm:text-sm"
                    >
                      {t(course.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Company, Support, and Legal vertically balanced */}
            <div className="flex flex-col gap-5 sm:gap-6">
              {/* Company */}
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <h3 className="font-manrope text-sm font-bold text-neutral-700 sm:text-base">
                  {t("companyHeading")}
                </h3>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 sm:gap-2.5">
                  {COMPANY_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-plus-jakarta-sans hover:text-brand-action text-xs font-medium text-neutral-800 transition-colors sm:text-sm"
                      >
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support */}
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <h3 className="font-manrope text-sm font-bold text-neutral-700 sm:text-base">
                  {t("supportHeading")}
                </h3>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 sm:gap-2.5">
                  {SUPPORT_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-plus-jakarta-sans hover:text-brand-action text-xs font-medium text-neutral-800 transition-colors sm:text-sm"
                      >
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal */}
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <h3 className="font-manrope text-sm font-bold text-neutral-700 sm:text-base">
                  {t("legalHeading")}
                </h3>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 sm:gap-2.5">
                  {LEGAL_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-plus-jakarta-sans hover:text-brand-action text-xs font-medium text-zinc-800 transition-colors sm:text-sm"
                      >
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Tablet & Desktop Navigation Layout (>= md): Exact 5-column Figma specification */}
          <div
            className="hidden flex-1 justify-between gap-2.5 md:flex lg:gap-6"
            aria-label="Footer Navigation"
          >
            {/* Courses: Column 1 */}
            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className="font-manrope text-sm font-bold text-neutral-700 md:text-sm lg:text-xl lg:font-medium">
                {t("coursesHeading")}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {COURSES_COL_1.map((course) => (
                  <li key={course.href}>
                    <Link
                      href={course.href}
                      className="font-plus-jakarta-sans hover:text-brand-action text-xs leading-snug font-medium text-neutral-800 transition-colors lg:text-base"
                    >
                      {t(course.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses: Column 2 (Continued) */}
            <div className="flex flex-col gap-2.5 lg:gap-4">
              <div className="h-5 md:h-5 lg:h-7" aria-hidden="true" />
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {COURSES_COL_2.map((course) => (
                  <li key={course.href}>
                    <Link
                      href={course.href}
                      className="font-plus-jakarta-sans hover:text-brand-action text-xs leading-snug font-medium text-neutral-800 transition-colors lg:text-base"
                    >
                      {t(course.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className="font-manrope text-sm font-bold text-neutral-700 md:text-sm lg:text-xl lg:font-medium">
                {t("companyHeading")}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-plus-jakarta-sans hover:text-brand-action text-xs leading-snug font-medium text-neutral-800 transition-colors lg:text-base"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className="font-manrope text-sm font-bold text-neutral-700 md:text-sm lg:text-xl lg:font-medium">
                {t("supportHeading")}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-plus-jakarta-sans hover:text-brand-action text-xs leading-snug font-medium text-neutral-800 transition-colors lg:text-base"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-2.5 lg:gap-4">
              <h3 className="font-manrope text-sm font-bold text-neutral-700 md:text-sm lg:text-xl lg:font-medium">
                {t("legalHeading")}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 md:gap-2 lg:gap-3.5">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-plus-jakarta-sans hover:text-brand-action text-xs leading-snug font-medium text-zinc-800 transition-colors lg:text-base"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Student / Partner Showcase Strip: Single line infinite continuous sliding marquee */}
        <div
          role="region"
          aria-label="Student and partner project showcase"
          className="relative w-full overflow-hidden py-3"
        >
          <div className="animate-marquee flex w-max flex-nowrap items-center gap-3 will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...SHOWCASE_ITEMS, ...SHOWCASE_ITEMS, ...SHOWCASE_ITEMS, ...SHOWCASE_ITEMS].map(
              (item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="relative size-20 shrink-0 overflow-hidden rounded-[8px] bg-neutral-200 shadow-sm transition-transform duration-200 hover:scale-105 sm:size-24"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={96}
                    height={96}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              ),
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
