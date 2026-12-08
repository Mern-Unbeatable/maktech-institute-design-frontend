import type { AiConversationDto, AiPromptSuggestionDto } from "../types";

export const DEFAULT_AI_PROMPT_SUGGESTIONS: AiPromptSuggestionDto[] = [
  {
    id: "p-1",
    category: "progress",
    prompt: "এই মাসে আমার course progress-এর সংক্ষিপ্ত চিত্র দাও।",
    promptEn: "Give me a summary of my course progress this month.",
  },
  {
    id: "p-2",
    category: "liveClass",
    prompt: "এই সপ্তাহে আমার কোন কোন live class আছে?",
    promptEn: "Which live classes do I have this week?",
  },
  {
    id: "p-3",
    category: "pendingModules",
    prompt: "আমার কোন কোন module এখনো complete করা বাকি?",
    promptEn: "Which modules do I still have left to complete?",
  },
  {
    id: "p-4",
    category: "testResult",
    prompt: "আমার সর্বশেষ test result কেমন হয়েছে?",
    promptEn: "How was my latest test result?",
  },
  {
    id: "p-5",
    category: "certificates",
    prompt: "কোন কোন course-এর certificate পাওয়ার যোগ্য হয়েছি?",
    promptEn: "Which courses am I eligible to receive a certificate for?",
  },
  {
    id: "p-6",
    category: "upcomingExams",
    prompt: "আমার upcoming exams কবে?",
    promptEn: "When are my upcoming exams?",
  },
];

export const MOCK_AI_CONVERSATIONS: AiConversationDto[] = [
  {
    id: "ai-conv-1",
    title: "Which of my open orders have a ...",
    titleBn: "কোন কোন কোর্সে রেজিস্ট্রেশন বাকি...",
    updatedAt: "Today, 11:20 AM",
    preview: "Checking order status and course enrollment verification...",
    messages: [
      {
        id: "msg-1-1",
        role: "user",
        content: "Which of my open orders have a pending payment verification?",
        timestamp: "11:18 AM",
      },
      {
        id: "msg-1-2",
        role: "assistant",
        content:
          "Based on your student ledger, your order **#ORD-2026-9812** for *'Advanced Microservices with Go'* is currently in processing. Your initial 50% installment was received, and access is fully provisioned.",
        timestamp: "11:20 AM",
      },
    ],
  },
  {
    id: "ai-conv-2",
    title: "Monthly affiliate commissions & sales status...",
    titleBn: "এই মাসে sales status অনুযায়ী আ...",
    updatedAt: "Yesterday, 4:45 PM",
    preview: "Checking affiliate earnings and lead conversion report...",
    messages: [
      {
        id: "msg-2-1",
        role: "user",
        content: "What is my affiliate sales commission status for this month?",
        timestamp: "4:43 PM",
      },
      {
        id: "msg-2-2",
        role: "assistant",
        content:
          "📊 **Your Monthly Affiliate Performance:**\n\n• **Total Referral Clicks**: 420\n• **Confirmed Admissions**: 12 learners\n• **Earned Commission**: ৳18,600\n• **Payout Status**: Approved (transfers on the 15th).",
        timestamp: "4:45 PM",
      },
    ],
  },
  {
    id: "ai-conv-3",
    title: "Web Development Module 12 Clarification",
    titleBn: "ওয়েব ডেভেলপমেন্ট মডিউল ১২ সমাধান",
    updatedAt: "Nov 9, 2026",
    preview: "Next.js 16 Server Actions caching behavior explained...",
    messages: [
      {
        id: "msg-3-1",
        role: "user",
        content: "How does `revalidatePath` interact with Turbopack in Next.js 16?",
        timestamp: "2:10 PM",
      },
      {
        id: "msg-3-2",
        role: "assistant",
        content:
          "In Next.js 16 App Router, `revalidatePath` purges the Data Cache and tags corresponding to that route segment. When used inside Server Actions, it automatically ensures subsequent fetches on that path serve fresh data immediately.",
        timestamp: "2:12 PM",
      },
    ],
  },
];

export const MOCK_AI_RESPONSES: Record<string, string> = {
  "এই মাসে আমার course progress-এর সংক্ষিপ্ত চিত্র দাও।":
    "📊 **চলতি মাসে আপনার কোর্স অগ্রগতি (Course Progress Summary):**\n\n• **Web Development Bootcamp**: ৭২% সম্পন্ন (৬৪/৮৮ ক্লাস শেষ)\n• **Next.js & React 19 Mastery**: ৫৪% সম্পন্ন (১২/২২ মডিউল শেষ)\n• **UI/UX Design with Figma**: ৮৯% সম্পন্ন (সার্টিফিকেশন প্রজেক্ট চলমান)\n\nচলতি সপ্তাহে আপনি মোট **৮ ঘন্টা ৪৫ মিনিট** অধ্যয়ন করেছেন। দারুণ অগ্রগতি বজায় রাখুন!",
  "Give me a summary of my course progress this month.":
    "📊 **Course Progress Summary for November:**\n\n• **Web Development Bootcamp**: 72% completed (64/88 classes finished)\n• **Next.js & React 19 Mastery**: 54% completed (12/22 modules finished)\n• **UI/UX Design with Figma**: 89% completed (Capstone evaluation underway)\n\nYou have spent **8 hours 45 minutes** in active learning this week. Excellent momentum!",
  "এই সপ্তাহে আমার কোন কোন live class আছে?":
    "📅 **এই সপ্তাহের লাইভ ক্লাসের সময়সূচি (Upcoming Live Classes):**\n\n1. **Web Development**: বুধবার, রাত ৮:০০ টা — *Next.js 16 App Router Deep Dive*\n2. **Database Architecture**: শুক্রবার, রাত ৯:০০ টা — *PostgreSQL Indexing & Optimization*\n\nক্লাস শুরুর ১৫ মিনিট আগে আপনার ড্যাশবোর্ডে লাইভ ক্লাসের লিঙ্ক সক্রিয় হবে।",
  "Which live classes do I have this week?":
    "📅 **Your Upcoming Live Classes This Week:**\n\n1. **Web Development**: Wednesday at 8:00 PM — *Next.js 16 App Router Deep Dive*\n2. **Database Architecture**: Friday at 9:00 PM — *PostgreSQL Indexing & Optimization*\n\nThe Zoom/Live meeting room opens 15 minutes before scheduled start time.",
  "আমার কোন কোন module এখনো complete করা বাকি?":
    "📚 **আপনার বাকি থাকা মডিউলসমূহ (Pending Modules):**\n\n• **Module 14**: Server Actions & Optimistic UI Updates\n• **Module 15**: Role-Based Access Control (RBAC) & Next-Auth\n• **Module 16**: CI/CD Deployment with Docker & Vercel\n\nপরবর্তী লাইভ ক্লাসের আগেই মডিউল ১৪-এর প্র্যাকটিস টাস্ক সম্পন্ন করার পরামর্শ দেওয়া হচ্ছে।",
  "Which modules do I still have left to complete?":
    "📚 **Your Remaining Pending Modules:**\n\n• **Module 14**: Server Actions & Optimistic UI Updates\n• **Module 15**: Role-Based Access Control (RBAC) & Next-Auth\n• **Module 16**: CI/CD Deployment with Docker & Vercel\n\nWe recommend finishing Module 14 practice tasks prior to Wednesday's live class.",
  "আমার সর্বশেষ test result কেমন হয়েছে?":
    "🏆 **সর্বশেষ কুইজ টেস্ট ফলাফল:**\n\n• **কুইজের নাম**: React 19 & State Management Quiz\n• **প্রাপ্ত নম্বর**: ১৮ / ২০ (৯০%)\n• **গ্রেড**: Excellent (A+)\n• **স্ট্যাটাস**: পাস (Passed with Distinction)\n\nআপনার স্কোর আপনার ব্যাচের শীর্ষ ৫% শিক্ষার্থীর মধ্যে অবস্থান করছে!",
  "How was my latest test result?":
    "🏆 **Latest Quiz Assessment Result:**\n\n• **Quiz**: React 19 & State Management Quiz\n• **Score**: 18 / 20 (90%)\n• **Grade**: Passed with Distinction\n• **Cohort Rank**: Top 5% of enrolled learners\n\nKeep up the exceptional technical performance!",
  "কোন কোন course-এর certificate পাওয়ার যোগ্য হয়েছি?":
    "🎓 **সার্টিফিকেট প্রাপ্তির বর্তমান স্ট্যাটাস:**\n\n• **UI/UX Design Fundamentals**: যোগ্য (Eligible) — ফাইনাল ক্যাপস্টোন প্রজেক্ট মেন্টর দ্বারা অনুমোদিত হয়েছে। [সার্টিফিকেট ডাউনলোড করুন](/student/dashboard/certificates)\n• **Web Development Bootcamp**: ৩টি মডিউল বাকি (৭২% সম্পন্ন)। ৮০% মার্ক অতিক্রম করলেই সার্টিফিকেট জেনারেট হবে।",
  "Which courses am I eligible to receive a certificate for?":
    "🎓 **Certificate Eligibility Status:**\n\n• **UI/UX Design Fundamentals**: Eligible — Capstone approved with 94/100 score. [Download Certificate](/student/dashboard/certificates)\n• **Web Development Bootcamp**: 3 modules remaining (currently at 72%). Certificate unlocks upon reaching 80% passing grade.",
  "আমার upcoming exams কবে?":
    "📝 **আসন্ন পরীক্ষা ও অ্যাসেসমেন্ট শিডিউল:**\n\n• **Mid-Term Practical Assessment**: ২০ নভেম্বর, ২০২৬ (শুক্রবার সন্ধ্যা ৭:০০)\n• **Final Capstone Defense**: ৫ ডিসেম্বর, ২০২৬ (শনিবার দুপুর ৩:০০)\n\nপ্রস্তুতির জন্য রিসোর্স ট্যাবে নমুনা প্রশ্ন ও সিলেবাস গাইডলাইন আপলোড করা হয়েছে।",
  "When are my upcoming exams?":
    "📝 **Upcoming Examinations & Assessments:**\n\n• **Mid-Term Practical Assessment**: November 20, 2026 at 7:00 PM\n• **Final Capstone Defense**: December 5, 2026 at 3:00 PM\n\nStudy guides, rubric criteria, and sample tests are available under your Resources tab.",
};

