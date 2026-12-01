import { FaqCategoryDto, FaqItemDto } from "../types";

export const mockFaqCategoriesEn: FaqCategoryDto[] = [
  {
    id: "cat-1",
    slug: "general",
    title: "General Questions",
    description: "Foundational insights and high-level platform orientation for prospective and current learners.",
    iconName: "HelpCircle",
    count: 2,
  },
  {
    id: "cat-2",
    slug: "courses-enrollment",
    title: "Courses & Enrollment",
    description: "Curriculum pathways, live batch schedules, prerequisites, and registration procedures.",
    iconName: "GraduationCap",
    count: 2,
  },
  {
    id: "cat-3",
    slug: "live-courses",
    title: "Live Courses",
    description: "Real-time interactive session details, attendance guidelines, mentor office hours, and cohort dynamics.",
    iconName: "Video",
    count: 2,
  },
  {
    id: "cat-4",
    slug: "prerecorded-courses",
    title: "Pre-Recorded Courses",
    description: "Self-paced video modules, on-demand curriculum, lifetime repository access, and learning milestones.",
    iconName: "PlayCircle",
    count: 2,
  },
  {
    id: "cat-5",
    slug: "free-courses",
    title: "Free Courses",
    description: "Open-access foundational courses, community workshops, and introductory technology series.",
    iconName: "Sparkles",
    count: 2,
  },
  {
    id: "cat-6",
    slug: "payments-refunds",
    title: "Payments & Refunds",
    description: "Tuition fee structures, local mobile banking options, installment plans, and satisfaction guarantees.",
    iconName: "CreditCard",
    count: 2,
  },
  {
    id: "cat-7",
    slug: "student-account",
    title: "Student Account & Portal",
    description: "LMS dashboard credentials, profile management, password resets, and multi-device access.",
    iconName: "User",
    count: 2,
  },
  {
    id: "cat-8",
    slug: "certificates",
    title: "Certificates",
    description: "Accredited credentials, cryptographic verification, industry recognition, and graduation requirements.",
    iconName: "Award",
    count: 2,
  },
];

export const mockFaqCategoriesBn: FaqCategoryDto[] = [
  {
    id: "cat-1",
    slug: "general",
    title: "সাধারণ জিজ্ঞাসা",
    description: "নতুন এবং বর্তমান শিক্ষার্থীদের জন্য ম্যাকটেক প্ল্যাটফর্মের প্রাথমিক ধারণা ও সার্বিক নির্দেশনা।",
    iconName: "HelpCircle",
    count: 2,
  },
  {
    id: "cat-2",
    slug: "courses-enrollment",
    title: "কোর্স ও ভর্তি প্রক্রিয়া",
    description: "কারিকুলাম, লাইভ ব্যাচের সময়সূচী, কোর্সের যোগ্যতা ও সরাসরি ভর্তি সংক্রান্ত তথ্য।",
    iconName: "GraduationCap",
    count: 2,
  },
  {
    id: "cat-3",
    slug: "live-courses",
    title: "লাইভ কোর্স",
    description: "রিয়েল-টাইম লাইভ ক্লাস, উপস্থিতি নীতিমালা, মেন্টর সাপোর্ট এবং ব্যাচ সংক্রান্ত তথ্য।",
    iconName: "Video",
    count: 2,
  },
  {
    id: "cat-4",
    slug: "prerecorded-courses",
    title: "রেকর্ডেড কোর্স",
    description: "সেলফ-পেসড ভিডিও লেকচার, লাইফটাইম পোর্টাল অ্যাক্সেস এবং প্রয়োজনীয় কোড রিসোর্স।",
    iconName: "PlayCircle",
    count: 2,
  },
  {
    id: "cat-5",
    slug: "free-courses",
    title: "ফ্রি কোর্স সমূহ",
    description: "ফ্রি ফাউন্ডেশন কোর্স, কমিউনিটি ওয়ার্কশপ এবং প্রাথমিক স্কিল ডেভেলপমেন্ট গাইড।",
    iconName: "Sparkles",
    count: 2,
  },
  {
    id: "cat-6",
    slug: "payments-refunds",
    title: "পেমেন্ট ও রিফান্ড নীতিমালা",
    description: "কোর্স ফি, মোবাইল ব্যাংকিং অপশন, পেমেন্ট পদ্ধতি ও মানিব্যাক গ্যারান্টি।",
    iconName: "CreditCard",
    count: 2,
  },
  {
    id: "cat-7",
    slug: "student-account",
    title: "স্টুডেন্ট অ্যাকাউন্ট ও পোর্টাল",
    description: "লগইন তথ্য, পাসওয়ার্ড রিসেট এবং যেকোনো ডিভাইস থেকে পোর্টাল ব্যবহারের নিয়ম।",
    iconName: "User",
    count: 2,
  },
  {
    id: "cat-8",
    slug: "certificates",
    title: "সার্টিফিকেট ও স্বীকৃতি",
    description: "ইন্ডাস্ট্রি-স্বীকৃত সার্টিফিকেট, অনলাইন ভেরিফিকেশন কোড ও কর্মসংস্থান সহায়তা।",
    iconName: "Award",
    count: 2,
  },
];

export const mockFaqsEn: FaqItemDto[] = [
  // General
  {
    id: "faq-1",
    categorySlug: "general",
    question: "What is MakTech Institute?",
    answer: "MAKTECH Institute is a premier technology & vocational training institute in Bangladesh, offering industry-vetted live cohort diplomas, pre-recorded masterclasses, and hands-on project mentorship in Full-Stack Web Development, Digital Marketing, Cloud & DevOps, and UI/UX.",
    tags: ["about", "maktech", "institute", "overview"],
  },
  {
    id: "faq-2",
    categorySlug: "general",
    question: "Who can enroll in courses?",
    answer: "Our courses are open to students, fresh graduates, university undergraduates, and working professionals looking to transition into high-growth technology careers. There are no strict coding prerequisites for our beginner and foundation tracks.",
    tags: ["enrollment", "eligibility", "students", "admissions"],
  },

  // Courses & Enrollment
  {
    id: "faq-3",
    categorySlug: "courses-enrollment",
    question: "How do I enroll in a course or cohort?",
    answer: "Browse our course catalog, choose your preferred program (e.g., Full Stack Cohort or Digital Marketing Masterclass), and click 'Add to Cart' or 'Buy Now'. Complete your checkout securely using Card or Mobile Banking. LMS access and batch invitations are delivered immediately.",
    tags: ["enrollment", "registration", "how to join"],
  },
  {
    id: "faq-4",
    categorySlug: "courses-enrollment",
    question: "Can I switch batches if my personal schedule changes?",
    answer: "Yes, you may request a free batch transfer within the first 7 days of cohort kickoff. Simply reach out to your designated academic advisor or contact student support via email or phone.",
    tags: ["batch switch", "schedule", "timing"],
  },

  // Live Courses
  {
    id: "faq-5",
    categorySlug: "live-courses",
    question: "What happens if I miss a live session?",
    answer: "Every live session is recorded in Full HD and uploaded to your student portal within 2 hours of class completion. You also gain full access to the instructor's code repositories, project assets, and class discussion threads.",
    tags: ["live vs recorded", "recordings", "missed class"],
  },
  {
    id: "faq-6",
    categorySlug: "live-courses",
    question: "How does 1-on-1 mentorship and doubt-clearing work?",
    answer: "Cohort students have direct access to private Slack channels and dedicated weekly office hours with lead instructors. You can share your screen, receive line-by-line code reviews, and debug blockers collaboratively.",
    tags: ["mentorship", "support", "slack", "office hours"],
  },

  // Pre-Recorded Courses
  {
    id: "faq-7",
    categorySlug: "prerecorded-courses",
    question: "Do pre-recorded courses come with lifetime access?",
    answer: "Yes! All purchased pre-recorded masterclasses and e-books feature guaranteed lifetime portal access, including future lecture updates and curriculum revisions at no extra cost.",
    tags: ["lifetime access", "prerecorded", "videos"],
  },
  {
    id: "faq-8",
    categorySlug: "prerecorded-courses",
    question: "Are there practical projects in pre-recorded courses?",
    answer: "Every pre-recorded course is project-driven. You will build end-to-end production applications with starter kits, solution walkthroughs, and downloadable source code.",
    tags: ["projects", "hands on", "practice"],
  },

  // Free Courses
  {
    id: "faq-9",
    categorySlug: "free-courses",
    question: "Are free courses completely free of charge?",
    answer: "Yes, all courses listed under our Free Courses catalog are 100% free with no credit card or payment commitment required. Simply register your student account to begin learning.",
    tags: ["free courses", "free", "cost"],
  },
  {
    id: "faq-10",
    categorySlug: "free-courses",
    question: "Do free courses provide completion certificates?",
    answer: "Free foundational courses provide a verifiable digital completion badge. Full accredited industrial diplomas and verified credentials are reserved for live cohort and professional masterclass graduates.",
    tags: ["certificates", "free", "credentials"],
  },

  // Payments & Refunds
  {
    id: "faq-11",
    categorySlug: "payments-refunds",
    question: "Which payment methods are accepted?",
    answer: "We accept bKash, Cashbaba, Pathao Pay, GPay, Tap, Ook Wallet, and all regional debit and credit cards (Visa, Mastercard, Amex) through secured 256-bit SSL encrypted checkout.",
    tags: ["payments", "bkash", "card", "mobile banking"],
  },
  {
    id: "faq-12",
    categorySlug: "payments-refunds",
    question: "What is your refund policy?",
    answer: "We offer a 7-day satisfaction guarantee for all live cohort programs. If you feel the curriculum is not right for you, submit a refund request before the 2nd live session for a hassle-free refund.",
    tags: ["refund policy", "refund", "money back", "guarantee"],
  },

  // Student Account
  {
    id: "faq-13",
    categorySlug: "student-account",
    question: "How do I log in to my learning portal?",
    answer: "Click the 'Log In' button in the top navigation bar and enter your registered email address and password. Your initial credentials are sent via email immediately upon enrollment.",
    tags: ["login", "account", "portal", "password"],
  },
  {
    id: "faq-14",
    categorySlug: "student-account",
    question: "Can I access my learning materials from multiple devices?",
    answer: "Yes, our learning portal works smoothly across laptops, desktops, tablets, and smartphones with automatic progress synchronization across all devices.",
    tags: ["devices", "mobile", "sync"],
  },

  // Certificates
  {
    id: "faq-15",
    categorySlug: "certificates",
    question: "How can employers verify my MakTech certificate?",
    answer: "Every certificate issued contains a unique serial number and tamper-proof QR code. Employers and HR recruiters can verify credentials instantly at maktechinstitute.com/certificate/verify.",
    tags: ["certificates", "verification", "qr code", "employer"],
  },
  {
    id: "faq-16",
    categorySlug: "certificates",
    question: "Is the certificate recognized in the technology industry?",
    answer: "Yes, MakTech Institute adheres to ISO 9001:2015 educational management quality standards. Our alumni work at top software houses, tech enterprises, and international remote startups.",
    tags: ["certificates", "recognition", "iso", "jobs"],
  },
];

export const mockFaqsBn: FaqItemDto[] = [
  // General
  {
    id: "faq-1",
    categorySlug: "general",
    question: "ম্যাকটেক ইনস্টিটিউট কী এবং এখানে কী শেখানো হয়?",
    answer: "ম্যাকটেক ইনস্টিটিউট বাংলাদেশের একটি শীর্ষস্থানীয় প্রযুক্তি ও বৃত্তিমূলক প্রশিক্ষণ প্রতিষ্ঠান। এখানে ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, ক্লাউড ও ডেভঅপ্স এবং ইউআই/ইউএক্স ডিজাইনের ওপর ইন্ডাস্ট্রি-মানসম্মত লাইভ কোহর্ট ডিপ্লোমা ও হ্যান্ডস-অন প্রজেক্ট মেন্টরশিপ প্রদান করা হয়।",
    tags: ["about", "maktech", "institute", "overview"],
  },
  {
    id: "faq-2",
    categorySlug: "general",
    question: "কারা এই কোর্সগুলোতে ভর্তি হতে পারবেন?",
    answer: "বিশ্ববিদ্যালয়ের শিক্ষার্থী, সদ্য গ্র্যাজুয়েট এবং চাকরিজীবী—যে কেউ আইটি বা টেক ক্যারিয়ার গড়তে চাইলে আমাদের কোর্সে অংশ নিতে পারেন। আমাদের বিগিনার এবং ফাউন্ডেশন ট্র্যাকে পূর্ববর্তী কোনো কোডিং অভিজ্ঞতার প্রয়োজন নেই।",
    tags: ["enrollment", "eligibility", "students", "admissions"],
  },

  // Courses & Enrollment
  {
    id: "faq-3",
    categorySlug: "courses-enrollment",
    question: "আমি কীভাবে কোর্সে ভর্তি হতে পারি?",
    answer: "আমাদের কোর্স ক্যাটালগ থেকে আপনার পছন্দের কোর্সটি নির্বাচন করে 'Add to Cart' বা 'Buy Now'-এ ক্লিক করুন। এরপর বিকাশ বা কার্ডের মাধ্যমে সিকিউর পেমেন্ট সম্পন্ন করলেই আপনার ইমেইলে পোর্টাল অ্যাক্সেস এবং ক্লাসের শিডিউল চলে আসবে।",
    tags: ["enrollment", "registration", "how to join"],
  },
  {
    id: "faq-4",
    categorySlug: "courses-enrollment",
    question: "জরুরি প্রয়োজনে কি ব্যাচ পরিবর্তন করা সম্ভব?",
    answer: "হ্যাঁ, ক্লাস শুরুর প্রথম ৭ দিনের মধ্যে আপনার সুবিধাজনক অন্য কোনো লাইভ ব্যাচে বিনামূল্যে ট্রান্সফার হওয়ার আবেদন করতে পারবেন। এর জন্য শিক্ষার্থী সাপোর্ট টিমের সাথে যোগাযোগ করতে হবে।",
    tags: ["batch switch", "schedule", "timing"],
  },

  // Live Courses
  {
    id: "faq-5",
    categorySlug: "live-courses",
    question: "কোনো লাইভ ক্লাস মিস করলে কী হবে?",
    answer: "প্রতিটি লাইভ ক্লাস শেষ হওয়ার ২ ঘণ্টার মধ্যে ফুল এইচডি রেকর্ডিং ও প্রজেক্ট সোর্স কোড আপনার পার্সোনাল স্টুডেন্ট পোর্টালে আপলোড হয়ে যাবে, যা আপনি সুবিধাজনক সময়ে দেখে নিতে পারবেন।",
    tags: ["live vs recorded", "recordings", "missed class"],
  },
  {
    id: "faq-6",
    categorySlug: "live-courses",
    question: "মেন্টর সাপোর্ট ও সমস্যা সমাধান কীভাবে হয়?",
    answer: "কোহর্ট শিক্ষার্থীদের জন্য রয়েছে ডেডিকেটেড স্ল্যাক কমিউনিটি এবং সাপ্তাহিক অফিস আওয়ার্স। সেখানে স্ক্রিন শেয়ারের মাধ্যমে সরাসরি সিনিয়র মেন্টরদের সাথে কথা বলে কোডের যে কোনো সমস্যা সমাধান করে নেওয়া যায়।",
    tags: ["mentorship", "support", "slack", "office hours"],
  },

  // Pre-Recorded Courses
  {
    id: "faq-7",
    categorySlug: "prerecorded-courses",
    question: "রেকর্ডেড কোর্সের মেয়াদ কতদিন থাকে?",
    answer: "আমাদের যেকোনো রেকর্ডেড কোর্সে রয়েছে আজীবন বা লাইফটাইম অ্যাক্সেস গ্যারান্টি। ভবিষ্যতে নতুন ফ্রেমওয়ার্ক বা মডিউল আপডেট হলে আপনি বিনামূল্যে তার অ্যাক্সেস পাবেন।",
    tags: ["lifetime access", "prerecorded", "videos"],
  },
  {
    id: "faq-8",
    categorySlug: "prerecorded-courses",
    question: "রেকর্ডেড কোর্সে কি প্র্যাকটিক্যাল প্রজেক্ট করানো হয়?",
    answer: "হ্যাঁ, আমাদের প্রতিটি রেকর্ডেড কোর্স সম্পূর্ণ প্রজেক্ট-ভিত্তিক। এতে রিয়েল-ওয়ার্ল্ড ইন্ডাস্ট্রিয়াল প্রজেক্ট তৈরির সম্পূর্ণ হ্যান্ডস-অন গাইডলাইন অন্তর্ভুক্ত থাকে।",
    tags: ["projects", "hands on", "practice"],
  },

  // Free Courses
  {
    id: "faq-9",
    categorySlug: "free-courses",
    question: "ফ্রি কোর্সগুলো কি সত্যিই সম্পূর্ণ বিনামূল্যে?",
    answer: "হ্যাঁ, আমাদের ফ্রি কোর্স ক্যাটালগে থাকা প্রতিটি কোর্স ১০০% বিনামূল্যে এবং এর জন্য কোনো কার্ড বা পেমেন্ট তথ্যের প্রয়োজন হয় না।",
    tags: ["free courses", "free", "cost"],
  },
  {
    id: "faq-10",
    categorySlug: "free-courses",
    question: "ফ্রি কোর্সে কি সার্টিফিকেট পাওয়া যায়?",
    answer: "ফ্রি কোর্সে ডিজিটাল কমপ্লিশন ব্যাজ পাওয়া যায়। তবে প্রাতিষ্ঠানিক ও ভেরিফাইড পূর্ণাঙ্গ ডিপ্লোমা সার্টিফিকেট শুধুমাত্র লাইভ কোহর্ট কোর্সের গ্র্যাজুয়েটদের প্রদান করা হয়।",
    tags: ["certificates", "free", "credentials"],
  },

  // Payments & Refunds
  {
    id: "faq-11",
    categorySlug: "payments-refunds",
    question: "কী কী মাধ্যমে ফি পেমেন্ট করা যায়?",
    answer: "বিকাশ, নগদ, রকেট, ক্যাশবাবা, পাঠাও পে, ট্যাপ এবং ভিসা ও মাস্টারকার্ড ডেবিট/ক্রেডিট কার্ডের মাধ্যমে পেমেন্ট সম্পন্ন করা যায়।",
    tags: ["payments", "bkash", "card", "mobile banking"],
  },
  {
    id: "faq-12",
    categorySlug: "payments-refunds",
    question: "আপনাদের রিফান্ড বা মানিব্যাক নীতিমালা কী?",
    answer: "লাইভ কোর্সে রয়েছে ৭ দিনের সন্তুষ্টি গ্যারান্টি। ২য় ক্লাসের পূর্বে যদি মনে হয় কোর্সটি আপনার জন্য উপযুক্ত নয়, তবে কোনো প্রশ্ন ছাড়াই সম্পূর্ণ রিফান্ডের আবেদন করতে পারবেন।",
    tags: ["refund policy", "refund", "money back", "guarantee"],
  },

  // Student Account
  {
    id: "faq-13",
    categorySlug: "student-account",
    question: "লার্নিং পোর্টালে কীভাবে লগইন করবো?",
    answer: "ওয়েবসাইটের উপরে থাকা 'Log In' বাটনে ক্লিক করে আপনার নিবন্ধিত ইমেইল ও পাসওয়ার্ড প্রদান করে সরাসরি স্টুডেন্ট ড্যাশবোর্ডে প্রবেশ করতে পারবেন।",
    tags: ["login", "account", "portal", "password"],
  },
  {
    id: "faq-14",
    categorySlug: "student-account",
    question: "মোবাইল দিয়ে কি ক্লাস করা বা রিসোর্স পড়া সম্ভব?",
    answer: "হ্যাঁ, আমাদের লার্নিং পোর্টাল মোবাইল, ট্যাব ও পিসি—সব ডিভাইসের স্ক্রিনের জন্য পারফেক্টলি অপ্টিমাইজড।",
    tags: ["devices", "mobile", "sync"],
  },

  // Certificates
  {
    id: "faq-15",
    categorySlug: "certificates",
    question: "সার্টিফিকেট অনলাইন থেকে কীভাবে ভেরিফাই করা যায়?",
    answer: "প্রতিটি সার্টিফিকেটে একটি ইউনিক সিকিউরিটি আইডি ও কিউআর কোড থাকে। যে কেউ maktechinstitute.com/certificate/verify লিংকে গিয়ে সরাসরি সত্যতা যাচাই করতে পারবেন।",
    tags: ["certificates", "verification", "qr code", "employer"],
  },
  {
    id: "faq-16",
    categorySlug: "certificates",
    question: "ম্যাকটেকের সার্টিফিকেটের গ্রহণযোগ্যতা কেমন?",
    answer: "ম্যাকটেক ইনস্টিটিউট ISO 9001:2015 আন্তর্জাতিক মান বজায় রেখে শিক্ষা কার্যক্রম পরিচালনা করে। আমাদের গ্র্যাজুয়েটরা দেশ-বিদেশের শীর্ষস্থানীয় প্রতিষ্ঠানে সফলতার সাথে কাজ করছেন।",
    tags: ["certificates", "recognition", "iso", "jobs"],
  },
];

