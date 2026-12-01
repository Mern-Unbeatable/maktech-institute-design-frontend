import { AboutPageDataDto } from "../types";

export const mockAboutDataEn: AboutPageDataDto = {
  hero: {
    titlePart1: "Empowering Minds Through",
    highlight1: "Learning",
    titlePart2: "and",
    highlight2: "Turning",
    titlePart3: "Skills into Opportunities.",
    imageSrc: "/images/about/about-hero.jpg",
    imageAlt: "MakTech Institute collaborative learning team in contemporary office",
    metric1Value: "98%",
    metric1Label: "success ratio",
    metric2Value: "500+",
    metric2Label: "Student Learned",
    metricDescription:
      "We combine insight innovation to create experiences that convert and connect.",
    ctaText: "Our Story",
    ctaHref: "#our-story",
  },
  mission: {
    missionText:
      "At MakTech Institute, we are passionate about empowering learners with industry-relevant skills that unlock potential, accelerate careers, and create brighter futures.",
    collageImages: [
      {
        id: "classroom",
        src: "/images/about/about_image_5.png",
        alt: "MakTech hands-on workshop seminar room with open laptops",
      },
      {
        id: "discussion",
        src: "/images/about/about_image_2.png",
        alt: "Software engineers discussing system architecture",
      },
      {
        id: "collaboration",
        src: "/images/about/about_image_4.png",
        alt: "Mentors and learners collaborating over code review",
      },
      {
        id: "workstation",
        src: "/images/about/about_image_1.png",
        alt: "Spacious engineering lab workstation with dual monitors",
      },
      {
        id: "celebration",
        src: "/images/about/about_image_3.png",
        alt: "MakTech tech team celebrating graduate milestone",
      },
    ],
  },
  team: {
    badge: "OUR TEAM",
    title: "The People Behind MakTech Institute.",
    subtitle:
      "Behind every learning experience is a team that believes in sharing knowledge, supporting growth, and creating better opportunities through education.",
    members: [
      {
        id: "core-faculty",
        title: "The MakTech Core Faculty & Platform Engineering Team",
        subtitle: "All-hands quarterly research gathering at San Francisco Campus",
        tag: "Faculty Roster • 2025",
        imageSrc: "/images/about/team-faculty-campus.jpg",
        imageAlt: "MakTech core faculty and platform engineers on campus",
        thumbnailSrc: "/images/about/team-faculty-campus.jpg",
      },
      {
        id: "executive-director",
        title: "Academic Directorate & Curriculum Committee",
        subtitle: "Industry alignment and accredited curriculum governance",
        tag: "Executive Leadership",
        imageSrc: "/images/about/team-executive.jpg",
        imageAlt: "Executive director and academic leaders",
        thumbnailSrc: "/images/about/team-executive.jpg",
      },
      {
        id: "pedagogy-lead",
        title: "Instructional Design & Learning Experience Leads",
        subtitle: "Ensuring retention, hands-on comprehension, and mentor coaching",
        tag: "Pedagogy Experts",
        imageSrc: "/images/about/team-educator.jpg",
        imageAlt: "Instructional designer and pedagogy leads",
        thumbnailSrc: "/images/about/team-educator.jpg",
      },
      {
        id: "lab-mentors",
        title: "Live Cloud Lab & Technical Mentorship Staff",
        subtitle: "Supporting learners 24/7 through debugging and system architecture",
        tag: "Engineering Mentors",
        imageSrc: "/images/about/team-faculty-campus.jpg",
        imageAlt: "Cloud lab mentors guiding students",
        thumbnailSrc: "/images/about/team-faculty-campus.jpg",
      },
      {
        id: "career-success",
        title: "Career Placement & Talent Partnerships Bureau",
        subtitle: "Bridging the gap between certified graduates and global tech companies",
        tag: "Placement Support",
        imageSrc: "/images/about/team-faculty-campus.jpg",
        imageAlt: "Career support team matching graduates with employers",
        thumbnailSrc: "/images/about/team-faculty-campus.jpg",
      },
    ],
  },
  pedagogy: {
    badge: "OUR PEDAGOGICAL EDGE",
    title: "More Than Lessons. A Better Way to Learn.",
    subtitle:
      "Designed from the ground up for authentic comprehension, retention, and production-level execution.",
    features: [
      {
        id: "practical-learning",
        title: "Practical Learning",
        description:
          "Focus entirely on understanding and applying skills with real-world sandboxes, avoiding theoretical drift.",
        iconName: "Wrench",
      },
      {
        id: "clear-paths",
        title: "Clear Learning Paths",
        description:
          "Follow a vetted, sequential direction instead of piecing together scattered blog tutorials and disconnected videos.",
        iconName: "Split",
      },
      {
        id: "flexible-cadence",
        title: "Flexible Cadence",
        description:
          "Make tangible progress at a pace tailored to working professionals, with 24/7 on-demand lab sandbox access.",
        iconName: "Clock",
      },
      {
        id: "industry-relevant",
        title: "Industry Relevant",
        description:
          "Master engineering patterns, system design practices, and toolchains directly drawn from modern tech firms.",
        iconName: "Award",
      },
      {
        id: "continuous-feedback",
        title: "Continuous Feedback",
        description:
          "Strengthen your abilities through regular pull request reviews and constructive critique from experienced leads.",
        iconName: "MessageSquare",
      },
      {
        id: "growth-mindset",
        title: "Growth Mindset",
        description:
          "Cultivate the intellectual resilience and curiosity required to learn independently as technology shifts.",
        iconName: "Lightbulb",
      },
    ],
  },
  story: {
    badge: "OUR STORY",
    title: "Our Journey Begins with a Vision to Empower.",
    description:
      "At MakTech Institute, our story began with a simple vision—to make quality education and practical skills accessible to everyone. We believe that the right knowledge can transform lives and open doors to new opportunities. Through expert-led courses, hands-on projects, and continuous support, we help learners build confidence, develop in-demand skills, and shape a brighter future in the digital world.",
    quote: "Less passive watching. More meaningful learning.",
    author: "MUHAMMAD ALAMGIR KABIR, FOUNDER AT MAKTECH INSTITUTE",
    imageSrc: "/images/about/story-mentorship.jpg",
    imageAlt: "MakTech founder and engineering mentor coding with student",
    floatingCardTitle: "Built for Real Comprehension.",
    floatingCardDesc: "No rushed crash courses. Genuine craft.",
  },
};

export const mockAboutDataBn: AboutPageDataDto = {
  hero: {
    titlePart1: "মেধা ও মননের বিকাশে",
    highlight1: "শিক্ষা",
    titlePart2: "এবং দক্ষতাকে",
    highlight2: "সুযোগে",
    titlePart3: "রূপান্তরের অঙ্গীকার।",
    imageSrc: "/images/about/about-hero.jpg",
    imageAlt: "ম্যাকটেক ইনস্টিটিউটের শিক্ষা ও টিমওয়ার্কের পরিবেশ",
    metric1Value: "৯৮%",
    metric1Label: "সাফল্যের হার",
    metric2Value: "৫০০+",
    metric2Label: "শিক্ষার্থী প্রশিক্ষিত",
    metricDescription:
      "আমরা বাস্তব অভিজ্ঞতা ও উদ্ভাবনের সমন্বয়ে ভবিষ্যৎ উপযোগী ক্যারিয়ার গড়ায় সাহায্য করি।",
    ctaText: "আমাদের গল্প",
    ctaHref: "#our-story",
  },
  mission: {
    missionText:
      "ম্যাকটেক ইনস্টিটিউটে আমরা শিক্ষার্থীদের আধুনিক ও কর্মমুখী দক্ষতায় দক্ষ করে গড়ে তুলতে প্রতিশ্রুতিবদ্ধ, যা নতুন সুযোগের দ্বার উন্মোচন করে এবং উজ্জ্বল ভবিষ্যৎ নিশ্চিত করে।",
    collageImages: mockAboutDataEn.mission.collageImages,
  },
  team: {
    badge: "আমাদের টিম",
    title: "ম্যাকটেক ইনস্টিটিউটের পেছনের কারিগরেরা।",
    subtitle:
      "প্রতিটি সফল শিক্ষা অভিজ্ঞতার পেছনে রয়েছে এমন একটি টিম যারা জ্ঞান ছড়িয়ে দেওয়া ও ক্যারিয়ারের উন্নয়নকে ব্রত হিসেবে নিয়েছেন।",
    members: [
      {
        id: "core-faculty",
        title: "ম্যাকটেক কোর ফ্যাকাল্টি ও প্ল্যাটফর্ম ইঞ্জিনিয়ারিং টিম",
        subtitle: "সান ফ্রান্সিসকো ক্যাম্পাসে বার্ষিক একাডেমিক ও রিসার্চ সমাবেশ",
        tag: "ফ্যাকাল্টি রোস্টার • ২০২৫",
        imageSrc: "/images/about/team-faculty-campus.jpg",
        imageAlt: "ম্যাকটেক কোর ফ্যাকাল্টি ও ইঞ্জিনিয়ারিং টিম",
        thumbnailSrc: "/images/about/team-faculty-campus.jpg",
      },
      {
        id: "executive-director",
        title: "একাডেমিক ডিরেক্টরেট ও কারিকুলাম কমিটি",
        subtitle: "শিল্পবান্ধব সিলেবাস এবং প্রাতিষ্ঠানিক মানদণ্ড নিয়ন্ত্রণ",
        tag: "শীর্ষ নেতৃত্ব",
        imageSrc: "/images/about/team-executive.jpg",
        imageAlt: "একাডেমিক ডিরেক্টরেট ও শীর্ষ নেতৃত্ব",
        thumbnailSrc: "/images/about/team-executive.jpg",
      },
      {
        id: "pedagogy-lead",
        title: "ইন্সট্রাকশনাল ডিজাইন ও লার্নিং এক্সপেরিয়েন্স লিড",
        subtitle: "সহজবোধ্য পাঠদান এবং প্র্যাকটিক্যাল ল্যাব কার্যকারিতা যাচাই",
        tag: "শিক্ষণ বিশেষজ্ঞ",
        imageSrc: "/images/about/team-educator.jpg",
        imageAlt: "শিক্ষণ বিশেষজ্ঞ ও ট্রেইনারবৃন্দ",
        thumbnailSrc: "/images/about/team-educator.jpg",
      },
      {
        id: "lab-mentors",
        title: "লাইভ ক্লাউড ল্যাব ও টেকনিক্যাল মেন্টরশিপ স্টাফ",
        subtitle: "কোডিং সমস্যা ও আর্কিটেকচার সমাধানে সার্বক্ষণিক সহায়তা",
        tag: "ইঞ্জিনিয়ারিং মেন্টর",
        imageSrc: "/images/about/team-mentors.jpg",
        imageAlt: "ক্লাউড ল্যাব মেন্টর ও শিক্ষার্থীরা",
        thumbnailSrc: "/images/about/team-mentors.jpg",
      },
      {
        id: "career-success",
        title: "ক্যারিয়ার প্লেসমেন্ট ও ইন্ডাস্ট্রি পার্টনারশিপ",
        subtitle: "সার্টিফাইড গ্র্যাজুয়েটদের দেশের ও বিদেশের টেক কোম্পানিতে সুযোগ তৈরি",
        tag: "প্লেসমেন্ট সাপোর্ট",
        imageSrc: "/images/about/team-partnerships.jpg",
        imageAlt: "ক্যারিয়ার প্লেসমেন্ট টিম",
        thumbnailSrc: "/images/about/team-partnerships.jpg",
      },
    ],
  },
  pedagogy: {
    badge: "আমাদের শিক্ষাদানের বৈশিষ্ট্য",
    title: "শুধু পাঠদান নয়, শেখার এক অনন্য ও কার্যকর পদ্ধতি।",
    subtitle:
      "তাত্ত্বিক জানার বাইরে বাস্তবভিত্তিক প্রয়োগ, নিখুঁত বোধগম্যতা এবং ইন্ডাস্ট্রি উপযোগী দক্ষতার জন্য বিশেষভাবে নকশাকৃত।",
    features: [
      {
        id: "practical-learning",
        title: "ব্যবহারিক শিক্ষা",
        description:
          "কেবল তাত্ত্বিক পড়াশোনা নয়, সম্পূর্ণ রিয়েল-ওয়ার্ল্ড স্যান্ডবক্স ও প্রজেক্টে কাজ করার মাধ্যমে দক্ষতা অর্জন।",
        iconName: "Wrench",
      },
      {
        id: "clear-paths",
        title: "সুনির্দিষ্ট লার্নিং পাথ",
        description:
          "বিক্ষিপ্ত ভিডিও বা টিউটোরিয়াল না দেখে সুবিন্যস্ত ও ধাপে ধাপে সাজানো নির্দেশিকা অনুসরণ।",
        iconName: "Split",
      },
      {
        id: "flexible-cadence",
        title: "সুবিধাজনক সময়সূচি",
        description:
          "চাকরিজীবী ও শিক্ষার্থীদের উপযোগী ক্লাসের সময় ও ২৪/৭ অন-ডিমান্ড ক্লাউড ল্যাব অ্যাক্সেস।",
        iconName: "Clock",
      },
      {
        id: "industry-relevant",
        title: "শিল্পের সাথে প্রাসঙ্গিক",
        description:
          "আধুনিক শীর্ষ টেক ফার্মগুলো যে আর্কিটেকচার ও টুলচেন ব্যবহার করে ঠিক তারই সরাসরি অনুকরণ ও চর্চা।",
        iconName: "Award",
      },
      {
        id: "continuous-feedback",
        title: "ধারাবাহিক ফিডব্যাক",
        description:
          "নিয়মিত গিটহাব পুল রিকোয়েস্ট রিভিউ এবং অভিজ্ঞ মেন্টরদের গঠনমূলক পর্যালোচনার মাধ্যমে নিজেকে উন্নত করুন।",
        iconName: "MessageSquare",
      },
      {
        id: "growth-mindset",
        title: "উন্নয়নমুখী মনস্তত্ত্ব",
        description:
          "প্রযুক্তির দ্রুত পরিবর্তনের সাথে খাপ খাইয়ে নিতে স্বনির্ভরভাবে নতুন প্রযুক্তি আয়ত্তের মানসিকতা তৈরি।",
        iconName: "Lightbulb",
      },
    ],
  },
  story: {
    badge: "আমাদের গল্প",
    title: "একটি স্বপ্ন আর সম্ভাবনার দ্বার খোলার গল্প।",
    description:
      "ম্যাকটেক ইনস্টিটিউটের সূচনা একটি সহজ লক্ষ্য নিয়ে—সবার কাছে মানসম্পন্ন ও প্রায়োগিক প্রযুক্তি শিক্ষাকে পৌঁছে দেওয়া। আমরা বিশ্বাস করি সঠিক জ্ঞান মানুষের জীবন পাল্টে দিতে পারে। অভিজ্ঞ শিক্ষক, বাস্তব প্রজেক্ট এবং সার্বক্ষণিক সহযোগিতার মাধ্যমে আমরা প্রতিটি শিক্ষার্থীর আত্মবিশ্বাস তৈরি করি।",
    quote: "নিষ্ক্রিয়ভাবে দেখার চেয়ে বাস্তব কাজের মাধ্যমে শেখাই আসল শিক্ষা।",
    author: "মুহাম্মদ আলমগীর কবির, প্রতিষ্ঠাতা, ম্যাকটেক ইনস্টিটিউট",
    imageSrc: "/images/about/story-mentorship.jpg",
    imageAlt: "ম্যাকটেকের প্রতিষ্ঠাতা ও মেন্টর কোডিং নির্দেশনা দিচ্ছেন",
    floatingCardTitle: "গভীর ও বাস্তব বোধগম্যতার জন্য নির্মিত।",
    floatingCardDesc: "কোনো তাড়াহুড়ো নয়, নিখুঁত কারিগরি উৎকর্ষ।",
  },
};

