import type { ProductDto } from "../types";

export const mockProducts: ProductDto[] = [
  {
    id: "prod-1",
    slug: "full-stack-web-engineering",
    title: {
      en: "Full-Stack Web Engineering",
      bn: "ফুল-স্ট্যাক ওয়েব ইঞ্জিনিয়ারিং",
    },
    description: {
      en: "Master modern web development with TypeScript, React 19, Next.js, and Node.js.",
      bn: "টাইপস্ক্রিপ্ট, রিঅ্যাক্ট ১৯, নেক্সট.জেএস এবং নোড.জেএস দিয়ে আধুনিক ওয়েব ডেভেলপমেন্ট শিখুন।",
    },
    category: "Software Development",
    thumbnail: "/courses/course-digital-marketing.jpg",
    price: 15000,
    currency: "BDT",
    publishedAt: "2026-01-10T00:00:00.000Z",
  },
  {
    id: "prod-2",
    slug: "ui-ux-design-architecture",
    title: {
      en: "UI/UX Design Architecture",
      bn: "ইউআই/ইউএক্স ডিজাইন আর্কিটেকচার",
    },
    description: {
      en: "Learn Figma design tokens, auto-layout systems, accessible design, and design-to-code translation.",
      bn: "ফিগমা ডিজাইন টোকেন, অটো-লেআউট সিস্টেম, এক্সেসিবল ডিজাইন এবং ডিজাইন-টু-কোড শিখুন।",
    },
    category: "Design",
    thumbnail: "/courses/course-social-media.jpg",
    price: 12000,
    currency: "BDT",
    publishedAt: "2026-01-15T00:00:00.000Z",
  },
  {
    id: "prod-3",
    slug: "cloud-devops-infrastructure",
    title: {
      en: "Cloud & DevOps Infrastructure",
      bn: "ক্লাউড এবং ডেভঅপ্স ইনফ্রাস্ট্রাকচার",
    },
    description: {
      en: "Production CI/CD pipelines, Docker containerization, Kubernetes, and cloud architecture.",
      bn: "প্রোডাকশন সিআই/সিডি পাইপলাইন, ডকার কন্টেইনারাইজেশন, কুবারনেটিস এবং ক্লাউড আর্কিটেকচার।",
    },
    category: "DevOps",
    thumbnail: "/courses/course-seo-ads.jpg",
    price: 18000,
    currency: "BDT",
    publishedAt: "2026-01-20T00:00:00.000Z",
  },
];
