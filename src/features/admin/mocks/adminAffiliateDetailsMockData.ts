import type {
  AdminAffiliateDetailsDto,
  AdminAffiliateReferralCourseDto,
} from "../types";

import { ADMIN_AFFILIATES_MOCK_DATA } from "./adminAffiliatesMockData";

const REFERRAL_COURSES: AdminAffiliateReferralCourseDto[] = [
  {
    id: "course-digital-marketing",
    name: "Digital Marketing",
    nameBn: "ডিজিটাল মার্কেটিং",
    price: 6000,
    discountPercent: 15,
    commission: 1000,
  },
  {
    id: "course-graphics-design",
    name: "Graphics Design",
    nameBn: "গ্রাফিক্স ডিজাইন",
    price: 9000,
    discountPercent: 15,
    commission: 1000,
  },
  {
    id: "course-full-stack-development",
    name: "Full Stack Development",
    nameBn: "ফুল স্ট্যাক ডেভেলপমেন্ট",
    price: 8000,
    discountPercent: 15,
    commission: 1000,
  },
];

const JOINED_LABELS: Record<string, { en: string; bn: string }> = {
  "aff-1": { en: "Mar 3, 2024", bn: "৩ মার্চ ২০২৪" },
  "aff-2": { en: "Jan 18, 2025", bn: "১৮ জানুয়ারি ২০২৫" },
  "aff-3": { en: "Jul 9, 2023", bn: "৯ জুলাই ২০২৩" },
  "aff-4": { en: "Sep 14, 2022", bn: "১৪ সেপ্টেম্বর ২০২২" },
  "aff-5": { en: "Nov 27, 2024", bn: "২৭ নভেম্বর ২০২৪" },
  "aff-6": { en: "Apr 5, 2023", bn: "৫ এপ্রিল ২০২৩" },
  "aff-7": { en: "Feb 22, 2025", bn: "২২ ফেব্রুয়ারি ২০২৫" },
  "aff-8": { en: "Oct 11, 2024", bn: "১১ অক্টোবর ২০২৪" },
  "aff-9": { en: "Jun 30, 2023", bn: "৩০ জুন ২০২৩" },
  "aff-10": { en: "Aug 2, 2025", bn: "২ আগস্ট ২০২৫" },
  "aff-11": { en: "May 16, 2024", bn: "১৬ মে ২০২৪" },
  "aff-12": { en: "Dec 1, 2023", bn: "১ ডিসেম্বর ২০২৩" },
};

/**
 * Builds the details DTO for one affiliate from the roster entry.
 * Joined date and referred courses are mock-only until the API exists.
 */
export function getAdminAffiliateDetails(
  id: string,
): AdminAffiliateDetailsDto | undefined {
  const affiliate = ADMIN_AFFILIATES_MOCK_DATA.affiliates.find(
    (item) => item.id === id,
  );
  if (!affiliate) return undefined;

  const joined = JOINED_LABELS[id];

  return {
    id: affiliate.id,
    name: affiliate.name,
    nameBn: affiliate.nameBn,
    email: affiliate.email,
    phone: affiliate.phone,
    promoName: affiliate.promoName,
    discountPercent: affiliate.discountPercent,
    commissionPercent: affiliate.commissionPercent,
    joinedLabel: joined?.en ?? "",
    joinedLabelBn: joined?.bn,
    referralCourses: REFERRAL_COURSES,
  };
}
