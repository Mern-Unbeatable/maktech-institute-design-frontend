import { AboutPageDataDto } from "../types";

const TEAM_IMAGE = "/images/about/team-faculty-campus.jpg";

export const mockAboutDataEn: AboutPageDataDto = {
  hero: {
    titlePart1: "Empowering Learners Through",
    highlight1: "Practical IT Education",
    titlePart2: "and",
    highlight2: "Industry-Ready",
    titlePart3: "Skills.",
    imageSrc: "/images/about/about-hero.jpg",
    imageAlt: "MAKTECH Institute learners in a practical training session",
    metric1Value: "1,750+",
    metric1Label: "Students Trained",
    metric2Value: "16",
    metric2Label: "Career-Ready Programs",
    metricDescription:
      "At MAKTECH Institute, we empower learners with practical IT skills, professional training, and expert guidance to help them grow, develop their potential, and prepare for future career opportunities.",
    ctaText: "Our Story",
    ctaHref: "#our-story",
  },
  mission: {
    missionText:
      "At MAKTECH Institute, we believe that learning should go beyond theory. We focus on practical education, hands-on training, and industry-relevant skills to help learners build confidence and prepare for the digital world.\nThrough professional instructors, modern learning facilities, and flexible learning opportunities, we aim to make quality IT education accessible to everyone.",
    collageImages: [
      {
        id: "classroom",
        src: "/images/about/about_image_5.png",
        alt: "MAKTECH hands-on workshop seminar room with open laptops",
      },
      {
        id: "discussion",
        src: "/images/about/about_image_2.png",
        alt: "Learners discussing a practical assignment",
      },
      {
        id: "collaboration",
        src: "/images/about/about_image_4.png",
        alt: "Mentors and learners collaborating in class",
      },
      {
        id: "workstation",
        src: "/images/about/about_image_1.png",
        alt: "Training lab workstation",
      },
      {
        id: "celebration",
        src: "/images/about/about_image_3.png",
        alt: "MAKTECH learners after a training milestone",
      },
    ],
  },
  team: {
    badge: "OUR TEAM",
    title: "The People Behind MAKTECH Institute.",
    subtitle:
      "Behind every successful learning experience is a dedicated team of professionals, experienced trainers, and mentors. At MAKTECH Institute, our team is committed to sharing knowledge, supporting learners, and creating meaningful learning opportunities.",
    members: [
      {
        id: "core-faculty",
        title: "The MAKTECH Institute Team",
        subtitle: "Professionals, trainers, and mentors supporting every learner",
        tag: "MAKTECH Team",
        imageSrc: TEAM_IMAGE,
        imageAlt: "The MAKTECH Institute team",
        thumbnailSrc: TEAM_IMAGE,
      },
      {
        id: "executive-director",
        title: "Academic Guidance Team",
        subtitle: "Keeping training practical, structured, and career-focused",
        tag: "Academic Team",
        imageSrc: "/images/about/team-executive.jpg",
        imageAlt: "MAKTECH academic guidance team",
        thumbnailSrc: "/images/about/team-executive.jpg",
      },
      {
        id: "pedagogy-lead",
        title: "Training and Learning Support",
        subtitle: "Helping learners practise, improve, and stay on track",
        tag: "Trainers",
        imageSrc: "/images/about/team-educator.jpg",
        imageAlt: "MAKTECH trainers supporting learners",
        thumbnailSrc: "/images/about/team-educator.jpg",
      },
      {
        id: "lab-mentors",
        title: "Classroom Mentors",
        subtitle: "Guiding practice during online and offline classes",
        tag: "Mentors",
        imageSrc: TEAM_IMAGE,
        imageAlt: "MAKTECH classroom mentors",
        thumbnailSrc: TEAM_IMAGE,
      },
      {
        id: "career-success",
        title: "Learner Support Team",
        subtitle: "Helping students move forward with confidence",
        tag: "Support",
        imageSrc: TEAM_IMAGE,
        imageAlt: "MAKTECH learner support team",
        thumbnailSrc: TEAM_IMAGE,
      },
    ],
  },
  pedagogy: {
    badge: "OUR PEDAGOGICAL EDGE",
    title: "More Than Lessons. A Better Way to Learn.",
    subtitle:
      "We believe that real learning happens through practice, exploration, and continuous improvement. Our learning approach combines professional instruction with practical experience to help learners develop skills they can use in the real world.",
    features: [
      {
        id: "practical-learning",
        title: "Practical Learning",
        description:
          "Learn through hands-on exercises, real-world tasks, and practical projects.",
        iconName: "Wrench",
      },
      {
        id: "clear-paths",
        title: "Clear Learning Paths",
        description:
          "Follow structured learning paths designed to help learners progress step by step.",
        iconName: "Split",
      },
      {
        id: "flexible-cadence",
        title: "Flexible Learning",
        description:
          "Choose between online and offline learning opportunities based on your needs and convenience.",
        iconName: "Clock",
      },
      {
        id: "industry-relevant",
        title: "Industry-Relevant Skills",
        description:
          "Develop practical knowledge and skills aligned with current technology and professional requirements.",
        iconName: "Award",
      },
      {
        id: "continuous-feedback",
        title: "Continuous Feedback",
        description:
          "Improve through assignments, practical assessments, and guidance from experienced instructors.",
        iconName: "MessageSquare",
      },
      {
        id: "growth-mindset",
        title: "Growth Mindset",
        description:
          "Build confidence, develop problem-solving abilities, and keep learning in a constantly evolving digital world.",
        iconName: "Lightbulb",
      },
    ],
  },
  story: {
    badge: "OUR STORY",
    title: "Our Journey Begins with a Vision to Empower.",
    description:
      "MAKTECH Institute was established with a vision to make professional IT education and practical skill development accessible to learners from different backgrounds.\n\nWe believe that the right knowledge, practical experience, and professional guidance can open doors to new opportunities.\n\nOur focus is on creating a learning environment where students can explore technology, develop industry-relevant skills, work on practical projects, and build confidence in their abilities.\n\nThrough professional training, experienced instructors, and flexible learning opportunities, MAKTECH Institute aims to support learners in their journey toward personal and professional growth.",
    quote:
      "Learn beyond technology. Embrace AI, build innovation, and create opportunities for the future.",
    author: "Muhammad Alamgir Kabir, Founder, MAKTECH Institute",
    imageSrc: "/images/about/story-mentorship.jpg",
    imageAlt: "MAKTECH founder guiding a learner",
    floatingCardTitle: "Learning that goes beyond theory.",
    floatingCardDesc: "Practical skills, guidance, and confidence.",
  },
};

export const mockAboutDataBn: AboutPageDataDto = {
  hero: {
    titlePart1: "ব্যবহারিক আইটি শিক্ষায়",
    highlight1: "শিক্ষার্থীদের",
    titlePart2: "এগিয়ে নেওয়া এবং",
    highlight2: "ইন্ডাস্ট্রি-রেডি",
    titlePart3: "দক্ষতা গড়ে তোলা।",
    imageSrc: "/images/about/about-hero.jpg",
    imageAlt: "ম্যাকটেক ইনস্টিটিউটের ব্যবহারিক প্রশিক্ষণের পরিবেশ",
    metric1Value: "১,৭৫০+",
    metric1Label: "শিক্ষার্থী প্রশিক্ষিত",
    metric2Value: "১৬",
    metric2Label: "ক্যারিয়ার-রেডি প্রোগ্রাম",
    metricDescription:
      "ম্যাকটেক ইনস্টিটিউটে আমরা ব্যবহারিক আইটি দক্ষতা, পেশাদার প্রশিক্ষণ এবং অভিজ্ঞ নির্দেশনার মাধ্যমে শিক্ষার্থীদের বেড়ে উঠতে, সম্ভাবনা বিকাশ করতে এবং ভবিষ্যৎ ক্যারিয়ারের জন্য প্রস্তুত হতে সাহায্য করি।",
    ctaText: "আমাদের গল্প",
    ctaHref: "#our-story",
  },
  mission: {
    missionText:
      "ম্যাকটেক ইনস্টিটিউটে আমরা বিশ্বাস করি, শেখা শুধু তত্ত্বের মধ্যে সীমাবদ্ধ থাকা উচিত নয়। আমরা ব্যবহারিক শিক্ষা, হাতে-কলমে প্রশিক্ষণ এবং শিল্প-প্রাসঙ্গিক দক্ষতার ওপর জোর দিই, যাতে শিক্ষার্থীরা আত্মবিশ্বাস গড়ে তুলতে এবং ডিজিটাল বিশ্বের জন্য প্রস্তুত হতে পারে।\nপেশাদার প্রশিক্ষক, আধুনিক শিক্ষার সুযোগ-সুবিধা এবং নমনীয় শেখার ব্যবস্থার মাধ্যমে আমরা মানসম্পন্ন আইটি শিক্ষা সবার কাছে পৌঁছে দিতে চাই।",
    collageImages: mockAboutDataEn.mission.collageImages,
  },
  team: {
    badge: "আমাদের টিম",
    title: "ম্যাকটেক ইনস্টিটিউটের পেছনের মানুষেরা।",
    subtitle:
      "প্রতিটি সফল শিক্ষার অভিজ্ঞতার পেছনে রয়েছে পেশাদার, অভিজ্ঞ প্রশিক্ষক ও মেন্টরদের একটি নিবেদিত টিম। ম্যাকটেক ইনস্টিটিউটের টিম জ্ঞান ভাগ করে নেওয়া, শিক্ষার্থীদের সহায়তা করা এবং অর্থবহ শেখার সুযোগ তৈরি করতে প্রতিশ্রুতিবদ্ধ।",
    members: [
      {
        id: "core-faculty",
        title: "ম্যাকটেক ইনস্টিটিউট টিম",
        subtitle: "প্রতিটি শিক্ষার্থীর পাশে থাকা পেশাদার, প্রশিক্ষক ও মেন্টর",
        tag: "ম্যাকটেক টিম",
        imageSrc: TEAM_IMAGE,
        imageAlt: "ম্যাকটেক ইনস্টিটিউট টিম",
        thumbnailSrc: TEAM_IMAGE,
      },
      {
        id: "executive-director",
        title: "একাডেমিক গাইডেন্স টিম",
        subtitle: "প্রশিক্ষণকে ব্যবহারিক, সাজানো এবং ক্যারিয়ারমুখী রাখা",
        tag: "একাডেমিক টিম",
        imageSrc: "/images/about/team-executive.jpg",
        imageAlt: "ম্যাকটেক একাডেমিক গাইডেন্স টিম",
        thumbnailSrc: "/images/about/team-executive.jpg",
      },
      {
        id: "pedagogy-lead",
        title: "প্রশিক্ষণ ও লার্নিং সাপোর্ট",
        subtitle: "অনুশীলন, উন্নতি এবং ধারাবাহিক অগ্রগতিতে সহায়তা",
        tag: "প্রশিক্ষক",
        imageSrc: "/images/about/team-educator.jpg",
        imageAlt: "ম্যাকটেক প্রশিক্ষকরা শিক্ষার্থীদের সহায়তা করছেন",
        thumbnailSrc: "/images/about/team-educator.jpg",
      },
      {
        id: "lab-mentors",
        title: "ক্লাসরুম মেন্টর",
        subtitle: "অনলাইন ও অফলাইন ক্লাসে অনুশীলনে নির্দেশনা",
        tag: "মেন্টর",
        imageSrc: TEAM_IMAGE,
        imageAlt: "ম্যাকটেক ক্লাসরুম মেন্টর",
        thumbnailSrc: TEAM_IMAGE,
      },
      {
        id: "career-success",
        title: "শিক্ষার্থী সহায়তা টিম",
        subtitle: "আত্মবিশ্বাসের সাথে এগিয়ে যেতে শিক্ষার্থীদের সাহায্য",
        tag: "সাপোর্ট",
        imageSrc: TEAM_IMAGE,
        imageAlt: "ম্যাকটেক শিক্ষার্থী সহায়তা টিম",
        thumbnailSrc: TEAM_IMAGE,
      },
    ],
  },
  pedagogy: {
    badge: "আমাদের শিক্ষাদানের বৈশিষ্ট্য",
    title: "শুধু পাঠদান নয়, শেখার এক অনন্য ও কার্যকর পদ্ধতি।",
    subtitle:
      "আমরা বিশ্বাস করি, আসল শেখা হয় অনুশীলন, অন্বেষণ এবং ধারাবাহিক উন্নতির মাধ্যমে। আমাদের শেখার পদ্ধতিতে পেশাদার নির্দেশনার সাথে ব্যবহারিক অভিজ্ঞতা যুক্ত থাকে, যাতে শিক্ষার্থীরা বাস্তব জীবনে কাজে লাগানো যায় এমন দক্ষতা গড়ে তুলতে পারে।",
    features: [
      {
        id: "practical-learning",
        title: "ব্যবহারিক শিক্ষা",
        description:
          "হাতে-কলমে অনুশীলন, বাস্তব কাজ এবং ব্যবহারিক প্রজেক্টের মাধ্যমে শেখা।",
        iconName: "Wrench",
      },
      {
        id: "clear-paths",
        title: "সুনির্দিষ্ট লার্নিং পাথ",
        description:
          "ধাপে ধাপে এগোতে সাজানো লার্নিং পাথ অনুসরণ করা।",
        iconName: "Split",
      },
      {
        id: "flexible-cadence",
        title: "নমনীয় শেখার সুযোগ",
        description:
          "প্রয়োজন ও সুবিধা অনুযায়ী অনলাইন বা অফলাইন শেখার সুযোগ বেছে নেওয়া।",
        iconName: "Clock",
      },
      {
        id: "industry-relevant",
        title: "ইন্ডাস্ট্রি-প্রাসঙ্গিক দক্ষতা",
        description:
          "বর্তমান প্রযুক্তি ও পেশাগত প্রয়োজনের সাথে মিল রেখে ব্যবহারিক জ্ঞান ও দক্ষতা অর্জন।",
        iconName: "Award",
      },
      {
        id: "continuous-feedback",
        title: "ধারাবাহিক ফিডব্যাক",
        description:
          "অ্যাসাইনমেন্ট, ব্যবহারিক মূল্যায়ন এবং অভিজ্ঞ প্রশিক্ষকের নির্দেশনায় উন্নতি করা।",
        iconName: "MessageSquare",
      },
      {
        id: "growth-mindset",
        title: "উন্নয়নমুখী মানসিকতা",
        description:
          "আত্মবিশ্বাস গড়া, সমস্যা সমাধানের দক্ষতা বাড়ানো এবং পরিবর্তনশীল ডিজিটাল বিশ্বে শেখা চালিয়ে যাওয়া।",
        iconName: "Lightbulb",
      },
    ],
  },
  story: {
    badge: "আমাদের গল্প",
    title: "একটি স্বপ্ন আর সম্ভাবনার দ্বার খোলার গল্প।",
    description:
      "ম্যাকটেক ইনস্টিটিউট প্রতিষ্ঠিত হয়েছে বিভিন্ন পটভূমির শিক্ষার্থীদের কাছে পেশাদার আইটি শিক্ষা ও ব্যবহারিক দক্ষতা পৌঁছে দেওয়ার লক্ষ্য নিয়ে।\n\nআমরা বিশ্বাস করি, সঠিক জ্ঞান, ব্যবহারিক অভিজ্ঞতা এবং পেশাদার নির্দেশনা নতুন সুযোগের দরজা খুলে দিতে পারে।\n\nআমাদের লক্ষ্য এমন একটি শেখার পরিবেশ তৈরি করা, যেখানে শিক্ষার্থীরা প্রযুক্তি অন্বেষণ করতে, ইন্ডাস্ট্রি-প্রাসঙ্গিক দক্ষতা গড়তে, ব্যবহারিক প্রজেক্টে কাজ করতে এবং নিজের সামর্থ্যে আত্মবিশ্বাসী হতে পারে।\n\nপেশাদার প্রশিক্ষণ, অভিজ্ঞ প্রশিক্ষক এবং নমনীয় শেখার সুযোগের মাধ্যমে ম্যাকটেক ইনস্টিটিউট শিক্ষার্থীদের ব্যক্তিগত ও পেশাগত অগ্রযাত্রায় সহায়তা করতে চায়।",
    quote:
      "প্রযুক্তির বাইরেও শিখুন। এআইকে আপন করুন, উদ্ভাবন গড়ুন এবং ভবিষ্যতের সুযোগ তৈরি করুন।",
    author: "মুহাম্মদ আলমগীর কবির, প্রতিষ্ঠাতা, ম্যাকটেক ইনস্টিটিউট",
    imageSrc: "/images/about/story-mentorship.jpg",
    imageAlt: "ম্যাকটেকের প্রতিষ্ঠাতা একজন শিক্ষার্থীকে নির্দেশনা দিচ্ছেন",
    floatingCardTitle: "তত্ত্বের বাইরে গিয়ে শেখা।",
    floatingCardDesc: "ব্যবহারিক দক্ষতা, নির্দেশনা এবং আত্মবিশ্বাস।",
  },
};
