import type { CartItemDto, CouponDto } from "../types";

export const initialMockCartItems: CartItemDto[] = [
  {
    id: "cart-item-1",
    slug: "complete-digital-marketing-masterclass",
    title: {
      en: "Complete Digital Marketing Masterclass",
      bn: "কমপ্লিট ডিজিটাল মার্কেটিং মাস্টারক্লাস",
    },
    category: "Digital Marketing",
    categoryBadge: "DIGITAL MARKETING",
    courseType: "recorded",
    duration: {
      en: "38 hours on-demand video",
      bn: "৩৮ ঘণ্টার অন-ডিমান্ড ভিডিও",
    },
    instructorName: {
      en: "Expert Instructor",
      bn: "অভিজ্ঞ প্রশিক্ষক",
    },
    skillLevel: {
      en: "All Levels",
      bn: "সকল স্তর",
    },
    rating: 4.8,
    reviewsCount: 1420,
    price: 3000,
    originalPrice: 5000,
    discountBadge: "40% OFF",
    currency: "BDT",
    thumbnail: "/courses/course-digital-marketing.jpg",
  },
  {
    id: "cart-item-2",
    slug: "full-stack-web-development",
    title: {
      en: "Full Stack Web Development",
      bn: "ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট",
    },
    category: "Full Stack",
    categoryBadge: "FULL STACK",
    courseType: "recorded",
    duration: {
      en: "56 hours comprehensive curriculum",
      bn: "৫৬ ঘণ্টার বিস্তারিত কারিকুলাম",
    },
    instructorName: {
      en: "Expert Instructor",
      bn: "অভিজ্ঞ প্রশিক্ষক",
    },
    skillLevel: {
      en: "Intermediate to Advanced",
      bn: "মধ্যবর্তী থেকে উচ্চতর স্তর",
    },
    rating: 4.9,
    reviewsCount: 2890,
    price: 5000,
    originalPrice: 8000,
    discountBadge: "38% OFF",
    currency: "BDT",
    thumbnail: "/courses/course-web-dev.jpg",
  },
];

export const validCoupons: CouponDto[] = [
  {
    code: "MAKTECH500",
    discountAmount: 500,
  },
  {
    code: "SAVE10",
    discountAmount: 800,
    discountPercentage: 10,
  },
];

