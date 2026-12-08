import type { UserRole } from "@/features/auth/types";

/**
 * Dashboard page feature flags.
 *
 * Flip a page to `false` to:
 * 1) show a "Soon" badge in the sidebar, AND
 * 2) replace that page's UI with the shared Coming Soon screen.
 *
 * Flip back to `true` to restore the real page.
 * Do NOT comment out `page.tsx` files — toggle here instead.
 *
 * Note: both the sidebar and the page must share the same pageId key
 * (e.g. exams → INSTRUCTOR_PAGE_FLAGS.exams).
 */
export const INSTRUCTOR_PAGE_FLAGS = {
  overview: true,
  "my-courses": true,
  "my-students": true,
  "my-classes": true,
  exams: true,
  resources: true,
  community: true,
  chat: true,
  "affiliate-promo": true,
  earnings: true,
  notifications: true,
  profile: true,
} as const;

export const STUDENT_PAGE_FLAGS = {
  "my-courses": true,
  resources: true,
  progress: true,
  certificates: true,
  community: true,
  ebooks: true,
  chat: true,
  notifications: true,
  profile: true,
} as const;

export const AFFILIATE_PAGE_FLAGS = {
  overview: true,
  "payments-earnings": true,
  "purchases-commissions": true,
  notifications: true,
  profile: true,
} as const;

export const ADMIN_PAGE_FLAGS = {
  overview: true,
  courses: true,
  students: true,
  instructors: true,
  affiliates: true,
  "promo-codes": true,
  "upsell-offers": true,
  categories: true,
  community: true,
  chat: true,
  certificates: true,
  store: true,
  "book-orders": true,
  analytics: true,
  payouts: true,
  "help-center": true,
  "instructor-requests": true,
  faq: true,
  "role-permission": true,
  notifications: true,
  profile: true,
} as const;

export type InstructorPageId = keyof typeof INSTRUCTOR_PAGE_FLAGS;
export type StudentPageId = keyof typeof STUDENT_PAGE_FLAGS;
export type AffiliatePageId = keyof typeof AFFILIATE_PAGE_FLAGS;
export type AdminPageId = keyof typeof ADMIN_PAGE_FLAGS;

export type DashboardPageFlags = Record<string, boolean>;

const FLAGS_BY_ROLE: Record<UserRole, DashboardPageFlags> = {
  instructor: INSTRUCTOR_PAGE_FLAGS,
  student: STUDENT_PAGE_FLAGS,
  affiliate: AFFILIATE_PAGE_FLAGS,
  admin: ADMIN_PAGE_FLAGS,
};

/** Returns true when the page should render its real UI. */
export function isDashboardPageEnabled(role: UserRole, pageId: string): boolean {
  const flags = FLAGS_BY_ROLE[role];
  if (!(pageId in flags)) {
    return true;
  }
  return flags[pageId] === true;
}
