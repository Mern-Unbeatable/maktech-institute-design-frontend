import type { UpsellOfferDto } from "../types";

export const mockUpsellOffers: UpsellOfferDto[] = [
  {
    id: "upsell-full-stack",
    category: "digital-marketing",
    slug: "full-stack-web-development",
    title: {
      en: "Full Stack Web Development",
      bn: "ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট",
    },
    description: {
      en: "Master frontend and backend development and build modern, full-stack web applications.",
      bn: "ফ্রন্টএন্ড এবং ব্যাকএন্ড ডেভেলপমেন্ট আয়ত্ত করুন এবং আধুনিক ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরি করুন।",
    },
    features: [
      {
        en: "48 Live Sessions · 12 Real Projects · Certificate Included",
        bn: "৪৮টি লাইভ সেশন · ১২টি বাস্তব প্রজেক্ট · সার্টিফিকেট অন্তর্ভুক্ত",
      },
    ],
    originalPrice: 8000,
    discountedPrice: 2000,
    discountPercentage: 75,
    badge: {
      en: "SPECIAL UPSELL",
      bn: "স্পেশাল আপসেল",
    },
    thumbnail: "/courses/course-web-dev.jpg",
  },
  {
    id: "upsell-digital-marketing",
    category: "full-stack",
    slug: "complete-digital-marketing-masterclass",
    title: {
      en: "Complete Digital Marketing Masterclass",
      bn: "কমপ্লিট ডিজিটাল মার্কেটিং মাস্টারক্লাস",
    },
    description: {
      en: "Supercharge your career with modern growth marketing, SEO, analytics, and high-converting ad funnels.",
      bn: "আধুনিক গ্রোথ মার্কেটিং, এসইও, অ্যানালিটিক্স এবং কার্যকর বিজ্ঞাপন ফানেল শিখে আপনার ক্যারিয়ারকে এগিয়ে নিন।",
    },
    features: [
      {
        en: "38 Hours On-Demand · 15 Real Case Studies · Verified Certification",
        bn: "৩৮ ঘণ্টার কনটেন্ট · ১৫টি বাস্তব কেস স্টাডি · ভেরিফায়েড সার্টিফিকেট",
      },
    ],
    originalPrice: 5000,
    discountedPrice: 1500,
    discountPercentage: 70,
    badge: {
      en: "SPECIAL UPSELL",
      bn: "স্পেশাল আপসেল",
    },
    thumbnail: "/courses/course-digital-marketing.jpg",
  },
];

const fallbackOffer = mockUpsellOffers[0];
if (!fallbackOffer) {
  throw new Error("mockUpsellOffers must contain at least one offer");
}
export const defaultUpsellOffer: UpsellOfferDto = fallbackOffer;
