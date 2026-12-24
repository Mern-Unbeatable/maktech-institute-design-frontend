import {
  SubProcessorItemDto,
  SubProcessorSectionDto,
  SubProcessorsMetadataDto,
} from "../types";

export const mockSubProcessorsMetadataEn: SubProcessorsMetadataDto = {
  lastUpdated: "October 24, 2024",
  policyCode: "MT-SUB-2024-V1",
  readTime: "Approx. 5 min read",
  complianceTier: "ISO/GDPR Aligned",
};

export const mockSubProcessorsMetadataBn: SubProcessorsMetadataDto = {
  lastUpdated: "২৪ অক্টোবর, ২০২৪",
  policyCode: "MT-SUB-2024-V1",
  readTime: "আনুমানিক ৫ মিনিট পাঠ",
  complianceTier: "ISO/GDPR কমপ্লায়েন্ট",
};

export const mockSubProcessorsTableItemsEn: SubProcessorItemDto[] = [
  {
    id: "hosting-cloud",
    providerName: "[Provider Name - Hosting / Cloud]",
    serviceProvided: "Hosting & Cloud Infrastructure",
    purposeOfProcessing:
      "Hosting and maintaining the website, virtual lab sandbox clusters, and database infrastructure.",
    websiteUrl: "https://maktech.edu",
    iconType: "cloud",
  },
  {
    id: "payment-gateway",
    providerName: "[Provider Name - Payment Gateway]",
    serviceProvided: "Payment Processing",
    purposeOfProcessing:
      "Processing course enrollments, digital subscriptions, and secure billing transactions.",
    websiteUrl: "https://maktech.edu",
    iconType: "payment",
  },
  {
    id: "email-messaging",
    providerName: "[Provider Name - Email & Messaging]",
    serviceProvided: "Email Services & Notifications",
    purposeOfProcessing:
      "Sending account activation, password resets, course alerts, and syllabus updates.",
    websiteUrl: "https://maktech.edu",
    iconType: "email",
  },
  {
    id: "telemetry-analytics",
    providerName: "[Provider Name - Telemetry & Analytics]",
    serviceProvided: "Analytics & Performance Monitoring",
    purposeOfProcessing:
      "Understanding platform usage patterns, latency diagnostics, and improving site performance.",
    websiteUrl: "https://maktech.edu",
    iconType: "analytics",
  },
  {
    id: "video-streaming",
    providerName: "[Provider Name - Video Streaming]",
    serviceProvided: "Video Hosting & Media Delivery",
    purposeOfProcessing:
      "Delivering low-latency course video streams, live class recordings, and masterclass replays.",
    websiteUrl: "https://maktech.edu",
    iconType: "video",
  },
  {
    id: "identity-security",
    providerName: "[Provider Name - Identity & Security]",
    serviceProvided: "Authentication & Fraud Prevention",
    purposeOfProcessing:
      "Single sign-on authentication, bot prevention, and safeguarding student accounts.",
    websiteUrl: "https://maktech.edu",
    iconType: "security",
  },
];

export const mockSubProcessorsTableItemsBn: SubProcessorItemDto[] = [
  {
    id: "hosting-cloud",
    providerName: "[প্রভাইডার নাম - হোস্টিং / ক্লাউড]",
    serviceProvided: "হোস্টিং ও ক্লাউড ইনফ্রাস্ট্রাকচার",
    purposeOfProcessing:
      "ওয়েবসাইট হোস্টিং, ভার্চুয়াল ল্যাব স্যান্ডবক্স ক্লাস্টার এবং ডেটাবেস অবকাঠামো পরিচালনা।",
    websiteUrl: "https://maktech.edu",
    iconType: "cloud",
  },
  {
    id: "payment-gateway",
    providerName: "[প্রভাইডার নাম - পেমেন্ট গেটওয়ে]",
    serviceProvided: "পেমেন্ট প্রসেসিং",
    purposeOfProcessing:
      "কোর্সে ভর্তি ফি, ডিজিটাল সাবস্ক্রিপশন এবং নিরাপদ লেনদেন সম্পাদন।",
    websiteUrl: "https://maktech.edu",
    iconType: "payment",
  },
  {
    id: "email-messaging",
    providerName: "[প্রভাইডার নাম - ইমেইল ও নোটিফিকেশন]",
    serviceProvided: "ইমেইল ও মেসেজিং সার্ভিস",
    purposeOfProcessing:
      "অ্যাকাউন্ট ভেরিফিকেশন, পাসওয়ার্ড রিসেট, ক্লাস অ্যালার্ট ও সিলেবাস আপডেট পাঠানো।",
    websiteUrl: "https://maktech.edu",
    iconType: "email",
  },
  {
    id: "telemetry-analytics",
    providerName: "[প্রভাইডার নাম - অ্যানালিটিক্স]",
    serviceProvided: "অ্যানালিটিক্স ও পারফরম্যান্স মনিটরিং",
    purposeOfProcessing:
      "প্ল্যাটফর্ম ব্যবহারের ধরন পর্যবেক্ষণ, ল্যাটেন্সি ডায়াগনস্টিকস এবং সাইটের গতি উন্নত করা।",
    websiteUrl: "https://maktech.edu",
    iconType: "analytics",
  },
  {
    id: "video-streaming",
    providerName: "[প্রভাইডার নাম - ভিডিও স্ট্রিমিং]",
    serviceProvided: "ভিডিও হোস্টিং ও মিডিয়া ডেলিভারি",
    purposeOfProcessing:
      "উচ্চমানের ভিডিও লেকচার স্ট্রিমিং, লাইভ ক্লাস রেকর্ডিং ও মাস্টারক্লাস রিপ্লে পরিবেশন।",
    websiteUrl: "https://maktech.edu",
    iconType: "video",
  },
  {
    id: "identity-security",
    providerName: "[প্রভাইডার নাম - আইডেন্টিটি ও সিকিউরিটি]",
    serviceProvided: "অথেনটিকেশন ও সাইবার নিরাপত্তা",
    purposeOfProcessing:
      "সিঙ্গেল সাইন-অন (SSO), বট প্রতিরোধ এবং স্টুডেন্ট অ্যাকাউন্টের সুরক্ষা নিশ্চিতকরণ।",
    websiteUrl: "https://maktech.edu",
    iconType: "security",
  },
];

export const mockSubProcessorsSectionsEn: SubProcessorSectionDto[] = [
  {
    id: "what-are-subprocessors",
    number: "01",
    title: "What Are Sub-processors?",
    paragraphs: [
      "Sub-processors are third-party service providers that may process personal information on behalf of MakTech Institute to help us operate, maintain, and improve our website and learning services.",
      "In accordance with global privacy frameworks, MakTech Institute evaluates each partner against rigorous standards of data confidentiality, technical robustness, and security posture prior to authorizing processing activities.",
    ],
  },
  {
    id: "why-we-use-subprocessors",
    number: "02",
    title: "Why We Use Sub-processors",
    description: "We may rely on third-party providers for services such as:",
    bulletPoints: [
      {
        label: "Website hosting and cloud infrastructure",
        text: " for high availability and scalable compute workloads.",
      },
      {
        label: "Payment processing",
        text: " and secure tokenization of student billing transactions.",
      },
      {
        label: "Email and communication delivery",
        text: " for administrative notices, grading reports, and course updates.",
      },
      {
        label: "Website analytics and performance monitoring",
        text: " to isolate interface bottlenecks and diagnose latency issues.",
      },
      {
        label: "Video hosting and online learning delivery",
        text: " ensuring optimized streaming of lecture footage across regions.",
      },
      {
        label: "Security, fraud prevention, and technical support",
        text: " safeguarding user identity and defending edge networks.",
      },
    ],
    calloutNote:
      "Note: Only verified service categories that MakTech Institute actually uses are engaged under strict data governance protocols.",
  },
  {
    id: "our-service-providers",
    number: "03",
    title: "Our Service Providers",
    description:
      "The following table provides the comprehensive registry of external entities authorized by MakTech Institute to process operational metadata or end-user records to provide core institutional offerings.",
    isTableSection: true,
    calloutNote:
      "Note: All provider entries and placeholders must be formally verified against MakTech Institute's executed Data Processing Agreements (DPAs) before final production publication.",
  },
  {
    id: "information-they-process",
    number: "04",
    title: "Information They May Process",
    paragraphs: [
      "Depending on the service, a provider may process information such as account details, contact information, transaction records, technical identifiers, or platform usage data.",
    ],
    minimizationCard: {
      title: "Data Minimization Principle",
      text: "Each provider should receive only the information necessary to perform its assigned function, subject to applicable agreements and legal requirements. Personal identifiers are never sold, rented, or distributed to secondary data brokers.",
    },
  },
  {
    id: "data-protection-security",
    number: "05",
    title: "Data Protection & Security",
    paragraphs: [
      "MakTech Institute should use appropriate contractual and technical safeguards when engaging providers that process personal information on its behalf.",
      "Where applicable, providers should be required to protect the information they handle, use it only for authorized purposes, and support relevant data protection obligations (including SOC 2, ISO 27001, and GDPR compliance where mandated). Regular technical verification and annual audit reviews are maintained.",
    ],
  },
  {
    id: "international-data-transfers",
    number: "06",
    title: "International Data Transfers",
    paragraphs: [
      "Some providers may process or store information in countries other than the user's country of residence. Where this occurs, MakTech Institute should disclose relevant transfer practices and implement appropriate safeguards (such as Standard Contractual Clauses or approved data privacy frameworks) when required by applicable law.",
    ],
  },
  {
    id: "updates-to-list",
    number: "07",
    title: "Updates to This List",
    paragraphs: [
      "We may update this page when our service providers or processing activities change. The latest revision date will be displayed at the top of the page.",
      "Where required, affected users will be notified of material changes in accordance with applicable law and our privacy commitments.",
    ],
  },
  {
    id: "questions-about-subprocessors",
    number: "08",
    title: "Questions About Sub-processors",
    paragraphs: [
      "For questions about our service providers or data processing practices, please contact MakTech Institute using the official contact information listed on our website:",
    ],
  },
];

export const mockSubProcessorsSectionsBn: SubProcessorSectionDto[] = [
  {
    id: "what-are-subprocessors",
    number: "০১",
    title: "সাব-প্রসেসর কী? (What Are Sub-processors?)",
    paragraphs: [
      "সাব-প্রসেসর হলো তৃতীয় পক্ষের এমন সেবাদাতা প্রতিষ্ঠান, যারা ম্যাকটেক ইনস্টিটিউটের পক্ষে শিক্ষার্থীদের ব্যক্তিগত তথ্য প্রক্রিয়াকরণ করে আমাদের প্ল্যাটফর্ম পরিচালনা, রক্ষণাবেক্ষণ ও মানোন্নয়নে সহায়তা করে।",
      "আন্তর্জাতিক ডেটা প্রাইভেসি ফ্রেমওয়ার্ক মেনে, প্রতিটি পার্টনার প্রতিষ্ঠানের তথ্যের গোপনীয়তা, প্রযুক্তিগত নিরাপত্তা ও ডেটা গভর্নেন্স কঠোরভাবে নিরীক্ষা করেই কেবল তাদের তথ্য প্রক্রিয়াকরণের অনুমতি প্রদান করা হয়।",
    ],
  },
  {
    id: "why-we-use-subprocessors",
    number: "০২",
    title: "কেন আমরা সাব-প্রসেসর ব্যবহার করি (Why We Use Sub-processors)",
    description: "আমরা নিম্নবর্ণিত সেবাসমূহের জন্য অনুমোদিত তৃতীয় পক্ষের সহায়তা গ্রহণ করতে পারি:",
    bulletPoints: [
      {
        label: "ওয়েবসাইট হোস্টিং ও ক্লাউড অবকাঠামো",
        text: " যাতে সার্বক্ষণিক সেবা এবং নির্ভরযোগ্য ক্লাউড কম্পিউটিং নিশ্চিত করা যায়।",
      },
      {
        label: "পেমেন্ট প্রসেসিং",
        text: " এবং শিক্ষার্থীদের লেনদেনের নিরাপদ টোকেনাইজেশন সম্পন্ন করতে।",
      },
      {
        label: "ইমেইল ও মেসেজিং ডেলিভারি",
        text: " যার মাধ্যমে কোর্স আপডেট, অ্যাকাডেমিক নোটিশ ও নোটিফিকেশন পাঠানো হয়।",
      },
      {
        label: "অ্যানালিটিক্স ও পারফরম্যান্স মনিটরিং",
        text: " যার সাহায্যে সাইটের গতি ও টেকনিক্যাল ত্রুটি চিহ্নিত করা যায়।",
      },
      {
        label: "ভিডিও স্ট্রিমিং ও লার্নিং ডেলিভারি",
        text: " যাতে দ্রুতগতির বাফারিং-মুক্ত কোর্স ভিডিও উপভোগ করা যায়।",
      },
      {
        label: "সাইবার নিরাপত্তা ও ফ্রড প্রিভেনশন",
        text: " যা অ্যাকাউন্ট সুরক্ষা এবং এজ নেটওয়ার্ক ডিফেন্স নিশ্চিত করে।",
      },
    ],
    calloutNote:
      "বিশেষ দ্রষ্টব্য: ম্যাকটেক ইনস্টিটিউট কেবলমাত্র অনুমোদিত ও নিরীক্ষিত ক্যাটাগরির সার্ভিস প্রোভাইডারদের কঠোর ডেটা চুক্তির অধীনে নিয়োগ করে থাকে।",
  },
  {
    id: "our-service-providers",
    number: "০৩",
    title: "আমাদের সার্ভিস প্রোভাইডার তালিকা (Our Service Providers)",
    description:
      "ম্যাকটেক ইনস্টিটিউটের শিক্ষা সেবাসমূহ পরিচালনার স্বার্থে প্রাতিষ্ঠানিক তথ্য প্রক্রিয়াকরণের জন্য অনুমোদিত বাহ্যিক প্রতিষ্ঠানের তালিকা নিচে উপস্থাপন করা হলো:",
    isTableSection: true,
    calloutNote:
      "বিশেষ দ্রষ্টব্য: চূড়ান্ত প্রকাশের পূর্বে সকল সার্ভিস প্রোভাইডারের তথ্য ম্যাকটেক ইনস্টিটিউটের মূল ডেটা প্রসেসিং চুক্তির (DPA) সাথে যাচাই করা আবশ্যক।",
  },
  {
    id: "information-they-process",
    number: "০৪",
    title: "তারা যেসব তথ্য প্রক্রিয়াকরণ করতে পারে (Information They May Process)",
    paragraphs: [
      "সার্ভিসের ধরন অনুসারে কোনো প্রতিষ্ঠান অ্যাকাউন্ট ক্রেডেনশিয়াল, যোগাযোগের তথ্য, লেনদেন রেকর্ড কিংবা ব্রাউজার ব্যবহারের ডেটা প্রসেস করতে পারে।",
    ],
    minimizationCard: {
      title: "ডেটা মিনিমাইজেশন নীতিমালা (Data Minimization)",
      text: "প্রতিটি সার্ভিস প্রোভাইডার কেবলমাত্র তাদের দায়িত্ব পালনের জন্য যতটুকু তথ্যের প্রয়োজন, ততটুকুই গ্রহণ করতে পারে। শিক্ষার্থীদের কোনো ব্যক্তিগত তথ্য কখনোই বিক্রি, ভাড়া বা ডেটা ব্রোকারদের কাছে হস্তান্তর করা হয় না।",
    },
  },
  {
    id: "data-protection-security",
    number: "০৫",
    title: "ডেটা সুরক্ষা ও নিরাপত্তা ব্যবস্থা (Data Protection & Security)",
    paragraphs: [
      "ব্যক্তিগত তথ্য সুরক্ষায় ম্যাকটেক ইনস্টিটিউট সার্ভিস প্রোভাইডারদের সাথে আন্তর্জাতিক চুক্তি ও আধুনিক কারিগরি নিরাপত্তা বজায় রাখে।",
      "প্রযোজ্য ক্ষেত্রে পার্টনারদের জন্য SOC 2, ISO 27001 এবং GDPR কমপ্লায়েন্স বাধ্যতামূলক করা হয় এবং নিয়মিত টেকনিক্যাল অডিট পরিচালনা করা হয়।",
    ],
  },
  {
    id: "international-data-transfers",
    number: "০৬",
    title: "আন্তর্জাতিক ডেটা স্থানান্তর (International Data Transfers)",
    paragraphs: [
      "কিছু সার্ভিস প্রোভাইডার শিক্ষার্থীর নিজ দেশের বাইরে তথ্য সংরক্ষণ করতে পারে। সেক্ষেত্রে স্ট্যান্ডার্ড কন্ট্রাকচুয়াল ক্লজ (SCC) কিংবা অনুমোদিত আন্তর্জাতিক প্রাইভেসি ফ্রেমওয়ার্ক মেনে ডেটা নিরাপত্তা নিশ্চিত করা হয়।",
    ],
  },
  {
    id: "updates-to-list",
    number: "০৭",
    title: "তালিকায় পরিবর্তন ও হালনাগাদ (Updates to This List)",
    paragraphs: [
      "সার্ভিস প্রোভাইডার বা প্রযুক্তিগত কার্যক্রমে কোনো পরিবর্তন এলে এই পেজে হালনাগাদ করা হবে। পেজের শীর্ষে সর্বশেষ আপডেটের তারিখ প্রদর্শিত থাকবে।",
    ],
  },
  {
    id: "questions-about-subprocessors",
    number: "০৮",
    title: "জিজ্ঞাসা ও যোগাযোগ (Questions About Sub-processors)",
    paragraphs: [
      "আমাদের সাব-প্রসেসর বা তথ্য প্রক্রিয়াকরণ সম্পর্কে যেকোনো প্রশ্ন থাকলে নিচের অফিশিয়াল মাধ্যমে যোগাযোগ করতে পারেন:",
    ],
  },
];
