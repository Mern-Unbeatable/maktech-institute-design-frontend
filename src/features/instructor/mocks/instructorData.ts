import { InstructorPageDataDto } from "../types";

export const mockInstructorDataEn: InstructorPageDataDto = {
  hero: {
    title: "Share Your Expertise. Inspire the Next Generation.",
    description:
      "Turn your knowledge into meaningful impact. Join MakTech Institute as an instructor and help learners develop the skills they need to build successful careers.",
    imageSrc: "/instructor_hero.png",
    imageAlt: "Hand holding an illuminated lightbulb against a soft sunset sky",
    benefits: [
      {
        id: "benefit-1",
        title: "Reach More Learners",
        description:
          "Share your knowledge with learners who are eager to develop new skills and advance their careers.",
        iconName: "Globe",
      },
      {
        id: "benefit-2",
        title: "Showcase Your Expertise",
        description:
          "Build your professional reputation by sharing your experience and practical knowledge.",
        iconName: "Award",
      },
      {
        id: "benefit-3",
        title: "Make a Real Impact",
        description:
          "Help learners gain confidence, develop valuable skills, and achieve their career goals.",
        iconName: "Zap",
      },
      {
        id: "benefit-4",
        title: "Grow with Our Community",
        description:
          "Become part of a learning community focused on knowledge sharing and professional growth.",
        iconName: "Users",
      },
    ],
  },
  form: {
    title: "Ready to Become an Instructor?",
    description:
      "Tell us a little about yourself and your expertise. Our team will review your application and contact you to discuss the next steps.",
    disclaimer:
      "Your information will only be used to review your instructor application and contact you about potential opportunities.",
    submitButtonText: "Submit Application",
    specialityOptions: [
      { label: "Web Development & Software Engineering", value: "web-dev" },
      { label: "Mobile App Development (Flutter / React Native)", value: "mobile-dev" },
      { label: "AI, Machine Learning & Data Science", value: "ai-data" },
      { label: "Digital Marketing & Growth Strategy", value: "digital-marketing" },
      { label: "Cyber Security & Ethical Hacking", value: "cyber-security" },
      { label: "UI/UX & Product Design", value: "design" },
      { label: "Video Editing & Motion Graphics", value: "video-motion" },
      { label: "Cloud Computing & DevOps", value: "devops" },
      { label: "Industrial Automation & Robotics", value: "automation" },
      { label: "Other Technical Domain", value: "other" },
    ],
  },
};

export const mockInstructorDataBn: InstructorPageDataDto = {
  hero: {
    title: "আপনার দক্ষতা ছড়িয়ে দিন। অনুপ্রাণিত করুন নতুন প্রজন্মকে।",
    description:
      "আপনার জ্ঞানকে রূপান্তর করুন অর্থবহ প্রভাবে। ইন্সট্রাক্টর হিসেবে ম্যাকটেক ইনস্টিটিউটে যুক্ত হয়ে শিক্ষার্থীদের ভবিষ্যৎ ক্যারিয়ারের জন্য প্রয়োজনীয় দক্ষতা অর্জনে সহায়তা করুন।",
    imageSrc: "/images/instructor/instructor-hero.jpg",
    imageAlt: "সূর্যাস্তের আকাশে এক হাতে উজ্জ্বল বাতি ধরে রাখা ছবি",
    benefits: [
      {
        id: "benefit-1",
        title: "আরও বেশি শিক্ষার্থীর কাছে পৌঁছান",
        description:
          "নতুন দক্ষতা শিখতে ও ক্যারিয়ার গড়তে আগ্রহী শিক্ষার্থীদের সাথে আপনার জ্ঞান শেয়ার করুন।",
        iconName: "Globe",
      },
      {
        id: "benefit-2",
        title: "আপনার দক্ষতা তুলে ধরুন",
        description:
          "বাস্তব অভিজ্ঞতা ও প্রায়োগিক জ্ঞান শেয়ার করে নিজের প্রফেশনাল সুনাম গড়ে তুলুন।",
        iconName: "Award",
      },
      {
        id: "benefit-3",
        title: "বাস্তব প্রভাব তৈরি করুন",
        description:
          "শিক্ষার্থীদের আত্মবিশ্বাস বাড়াতে, বাস্তব দক্ষতা অর্জন এবং ক্যারিয়ার লক্ষ্য পূরণে সহায়তা করুন।",
        iconName: "Zap",
      },
      {
        id: "benefit-4",
        title: "আমাদের কমিউনিটির সাথে সমৃদ্ধ হোন",
        description:
          "জ্ঞান বিনিময় ও প্রফেশনাল ক্যারিয়ার গ্রোথে নিবেদিত লার্নিং কমিউনিটির অংশ হোন।",
        iconName: "Users",
      },
    ],
  },
  form: {
    title: "ইন্সট্রাক্টর হতে আপনি কি প্রস্তুত?",
    description:
      "আপনার নিজের ও আপনার স্পেশালাইজেশন সম্পর্কে আমাদের জানান। আমাদের টিম আপনার আবেদন পর্যালোচনা করে পরবর্তী ধাপ নিয়ে যোগাযোগ করবে।",
    disclaimer:
      "আপনার তথ্য কেবল ইন্সট্রাক্টর আবেদন পর্যালোচনা ও সম্ভাব্য সুযোগ নিয়ে যোগাযোগের উদ্দেশ্যে ব্যবহৃত হবে।",
    submitButtonText: "আবেদন জমা দিন",
    specialityOptions: [
      { label: "ওয়েব ডেভেলপমেন্ট ও সফটওয়্যার ইঞ্জিনিয়ারিং", value: "web-dev" },
      { label: "মোবাইল অ্যাপ ডেভেলপমেন্ট (ফ্লাটার / রিঅ্যাক্ট নেটিভ)", value: "mobile-dev" },
      { label: "এআই, মেশিন লার্নিং ও ডেটা সায়েন্স", value: "ai-data" },
      { label: "ডিজিটাল মার্কেটিং ও গ্রোথ স্ট্র্যাটেজি", value: "digital-marketing" },
      { label: "সাইবার সিকিউরিটি ও এথিক্যাল হ্যাকিং", value: "cyber-security" },
      { label: "ইউআই/ইউএক্স ও প্রোডাক্ট ডিজাইন", value: "design" },
      { label: "ভিডিও এডিটিং ও মোশন গ্রাফিক্স", value: "video-motion" },
      { label: "ক্লাউড কম্পিউটিং ও ডেভঅপ্স", value: "devops" },
      { label: "ইন্ডাস্ট্রিয়াল অটোমেশন ও রোবোটিক্স", value: "automation" },
      { label: "অন্যান্য টেকনিক্যাল ডোমেইন", value: "other" },
    ],
  },
};

