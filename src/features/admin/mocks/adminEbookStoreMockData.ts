import type { ProductDto } from "@/features/products/types";

import type { AdminEbookStoreManagementDto, AdminManagedEbookDto } from "../types";

const EBOOK_COUNT = 38;
const PUBLISHED_COUNT = 32;

/** Book from the store list design (card grid). */
const GROWTH_PLAYBOOK: ProductDto = {
  id: "ebook-growth-playbook",
  slug: "growth-marketing-playbook",
  title: {
    en: "The Growth Marketing Playbook",
    bn: "দ্য গ্রোথ মার্কেটিং প্লেবুক",
  },
  description: {
    en: "A comprehensive manual for scaling acquisition funnels, conversion rate optimization, and brand performance.",
    bn: "অ্যাকুইজিশন ফানেল স্কেলিং, কনভার্সন অপটিমাইজেশন এবং ব্র্যান্ড পারফরম্যান্সের বিস্তারিত গাইড।",
  },
  category: "Digital Marketing",
  author: "Nadia Rahman",
  thumbnail: "/books/growth-marketing-playbook.svg",
  price: 200,
  originalPrice: 240,
  currency: "BDT",
  publishedAt: "2026-01-10T00:00:00.000Z",
  pages: 240,
};

/** Book from the store details design ("Modern React, Clearly Explained"). */
const MODERN_REACT: ProductDto = {
  id: "ebook-modern-react",
  slug: "modern-react-clearly-explained",
  title: {
    en: "Modern React, Clearly Explained",
    bn: "মডার্ন রিঅ্যাক্ট, ক্লিয়ারলি এক্সপ্লেইনড",
  },
  description: {
    en: "Learn component architecture, modern state patterns, performance, and the thinking behind maintainable React products.",
    bn: "কম্পোনেন্ট আর্কিটেকচার, আধুনিক স্টেট প্যাটার্ন, পারফরম্যান্স এবং মেইনটেইনেবল রিঅ্যাক্ট প্রোডাক্টের পেছনের চিন্তাভাবনা শিখুন।",
  },
  category: "Web Development",
  author: "Ethan Cole",
  thumbnail: "/books/gallery-open-book.svg",
  price: 24,
  originalPrice: 32,
  currency: "USD",
  publishedAt: "2025-01-15T00:00:00.000Z",
  pages: 412,
  specifications: {
    title: "Modern React, Clearly Explained",
    author: "Ethan Cole",
    category: "Web Development",
    language: "English",
    fileFormat: "PDF / EPUB",
    length: "412 pages",
    published: "January 2025",
    publisher: "Devcraft Books",
  },
};

const SAMPLE_BOOKS: ProductDto[] = [GROWTH_PLAYBOOK, MODERN_REACT];

export const ADMIN_EBOOK_STORE_MOCK_DATA: AdminEbookStoreManagementDto = {
  // Alternates the two sample books so the list shows distinct titles, each with a real details page.
  ebooks: Array.from({ length: EBOOK_COUNT }, (_, index): AdminManagedEbookDto => {
    const book = SAMPLE_BOOKS[index % SAMPLE_BOOKS.length] ?? GROWTH_PLAYBOOK;
    return {
      ...book,
      id: `ebook-${index + 1}`,
      status: index < PUBLISHED_COUNT ? "published" : "draft",
    };
  }),
  totalOrders: 6284,
  storeRevenue: 52680,
};

export function getAdminEbookById(id: string): AdminManagedEbookDto | undefined {
  return ADMIN_EBOOK_STORE_MOCK_DATA.ebooks.find((ebook) => ebook.id === id);
}
