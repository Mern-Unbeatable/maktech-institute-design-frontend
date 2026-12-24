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
  overview: false,
  "my-courses": false,
  "my-students": false,
  "my-classes": false,
  exams: false,
  resources: false,
  community: false,
  chat: false,
  "affiliate-promo": false,
  earnings: false,
  notifications: false,
  profile: false,
} as const;

export const STUDENT_PAGE_FLAGS = {
  "my-courses": true,
  bookmarks: true,
  resources: false,
  progress: false,
  certificates: false,
  community: false,
  chat: false,
  "mak-ai": false,
  ebooks: false,
  notifications: false,
  profile: false,
} as const;

export const AFFILIATE_PAGE_FLAGS = {
  overview: false,
  "payments-earnings": false,
  "purchases-commissions": false,
  notifications: false,
  profile: false,
} as const;

export const ADMIN_PAGE_FLAGS = {
  overview: false,
  courses: true,
  students: false,
  instructors: false,
  affiliates: false,
  "promo-codes": false,
  "upsell-offers": false,
  categories: false,
  community: false,
  chat: false,
  certificates: false,
  store: false,
  "book-orders": false,
  analytics: false,
  payouts: false,
  "help-center": false,
  "instructor-requests": false,
  faq: false,
  "role-permission": false,
  notifications: false,
  profile: false,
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
