import { PrivacyMetadataDto, PrivacySectionDto } from "../types";

export const mockPrivacyMetadataEn: PrivacyMetadataDto = {
  lastUpdated: "December 23, 2026",
  readTime: "Approx. 8 min read",
  policyCode: "MT-PRIV-2026-V1",
  documentVersion: "1.0.0",
  refCode: "MT-PRIV-2026",
};

export const mockPrivacyMetadataBn: PrivacyMetadataDto = {
  lastUpdated: "২৩ ডিসেম্বর, ২০২৬",
  readTime: "আনুমানিক ৮ মিনিট পাঠ",
  policyCode: "MT-PRIV-2026-V1",
  documentVersion: "১.০.০",
  refCode: "MT-PRIV-2026",
};

export const mockPrivacySectionsEn: PrivacySectionDto[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    paragraphs: [
      "At MAKTECH Institute, we respect your privacy and are committed to protecting your personal information.",
      "This Privacy Policy explains how MAKTECH Institute collects, uses, stores, and protects information when you visit our website, register for courses, enroll in our educational programs, or use our online and offline learning services.",
      "Our primary purpose in collecting student information is to manage academic activities and provide educational services effectively. We are committed to using personal information responsibly and maintaining its confidentiality.",
      "By using our website or enrolling in our courses, you acknowledge this Privacy Policy.",
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    description:
      "To provide our educational services and manage academic activities, we may collect the following information:",
    bulletPoints: [
      {
        label: "Personal Information:",
        text: " Full name, phone number, email address, and address or other details provided during registration, where required.",
      },
      {
        label: "Account Information:",
        text: " Student account details, login credentials, and account registration information.",
      },
      {
        label: "Academic Information:",
        text: " Course enrollment details, class attendance and participation records, learning progress and assessment results, assignments, projects, academic performance, and communication related to courses and educational activities.",
      },
      {
        label: "Payment Information:",
        text: " Payment status and transaction records, course fees and payment history, and relevant transaction references.",
      },
      {
        label: "Technical Information:",
        text: " Browser and device information, website usage information, and basic technical and diagnostic information, where collected.",
      },
    ],
    paragraphs: [
      "For online payments, necessary transaction information may be processed by the relevant payment service provider or financial institution. MAKTECH Institute does not intend to collect or store sensitive card or banking credentials unless explicitly required and securely supported by an authorized payment system.",
      "We only collect information that is reasonably necessary for our educational and operational activities.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "03",
    title: "How We Use Your Information",
    description:
      "MAKTECH Institute uses collected information strictly for academic, educational, and directly related institutional purposes. Your information may be used to:",
    bulletPoints: [
      { text: "Register students and manage student accounts." },
      { text: "Process course enrollment and admission." },
      { text: "Manage online and offline classes." },
      { text: "Maintain attendance and academic records." },
      { text: "Monitor student learning progress and performance." },
      { text: "Manage assignments, projects, and assessments." },
      { text: "Provide course materials and learning support." },
      { text: "Communicate class schedules, notices, and academic updates." },
      { text: "Manage course fees and payment records." },
      { text: "Provide student support and respond to academic inquiries." },
      { text: "Issue certificates to eligible students after course completion." },
      { text: "Provide career guidance and other educational support where applicable." },
      { text: "Maintain the security and proper operation of our website and learning services." },
    ],
    paragraphs: [
      "We do not use student information for unrelated commercial or promotional purposes.",
    ],
  },
  {
    id: "cookies-and-tracking",
    number: "04",
    title: "Cookies & Tracking Technologies",
    paragraphs: [
      "Our website may use cookies and similar technologies to maintain website functionality, remember user preferences, manage login sessions, and improve the overall browsing experience.",
      "These technologies may help us understand basic website usage and identify technical issues.",
      "You can manage or disable cookies through your browser settings. However, disabling certain cookies may affect some website features or functionality.",
      "Where required, applicable cookie information and consent options will be provided to users.",
    ],
  },
  {
    id: "how-we-share-information",
    number: "05",
    title: "How We Share Information",
    paragraphs: [
      "MAKTECH Institute respects the privacy and confidentiality of student information.",
      "We do not sell, rent, or share students' personal or academic information with third parties for external, commercial, advertising, or unrelated purposes.",
      "Student information is used internally for the institute's academic and educational operations, including course enrollment and student registration, class management and attendance, academic records and performance tracking, student communication and learning support, and course administration and educational activities.",
      "When a student makes an online payment, the relevant payment gateway, bank, or financial service provider may process the transaction information necessary to complete and verify the payment. Such processing is limited to payment-related purposes and is subject to the applicable provider's privacy and security practices.",
      "We may also disclose information where required by applicable law or a valid legal request.",
    ],
  },
  {
    id: "data-storage-and-security",
    number: "06",
    title: "Data Storage & Security",
    paragraphs: [
      "MAKTECH Institute takes reasonable steps to protect personal and academic information against unauthorized access, alteration, misuse, loss, or disclosure.",
      "We aim to ensure that student information is accessible only to authorized personnel who need it for legitimate academic or institutional responsibilities.",
      "We also take reasonable measures to maintain the confidentiality and security of student accounts and records.",
      "However, no website, digital platform, or electronic storage system can guarantee complete security. Therefore, we cannot guarantee absolute protection against every possible security risk.",
    ],
  },
  {
    id: "data-retention",
    number: "07",
    title: "Data Retention",
    description:
      "MAKTECH Institute retains student information only for as long as necessary to fulfill academic, educational, administrative, and legitimate institutional purposes. Information may be retained to:",
    bulletPoints: [
      { text: "Maintain student admission and enrollment records." },
      { text: "Preserve academic results, attendance, and course completion records." },
      { text: "Maintain payment and transaction records." },
      { text: "Provide ongoing educational support where applicable." },
      { text: "Meet applicable legal or regulatory requirements." },
      { text: "Resolve disputes or address legitimate institutional matters." },
    ],
    paragraphs: [
      "When personal information is no longer required, we will take reasonable steps to securely delete, destroy, or anonymize it, where appropriate and legally permitted.",
    ],
  },
  {
    id: "your-privacy-rights",
    number: "08",
    title: "Your Privacy Rights",
    description:
      "We respect your rights regarding your personal information. Depending on applicable laws and the nature of the information, you may:",
    bulletPoints: [
      { text: "Request access to your personal information." },
      { text: "Request correction of inaccurate or incomplete information." },
      { text: "Request deletion of personal information where applicable." },
      { text: "Ask questions about how your information is collected and used." },
      { text: "Raise concerns regarding the handling of your personal information." },
    ],
    callout: {
      text: "To make a privacy-related request, please contact MAKTECH Institute through the official contact information published on our website. We will review and respond to reasonable requests in accordance with applicable requirements and our institutional obligations.",
    },
  },
  {
    id: "third-party-services",
    number: "09",
    title: "Third-Party Services",
    paragraphs: [
      "Our website or learning services may use external technical services where necessary for website functionality, communication, online learning, or payment processing.",
      "For example, an online payment provider or financial institution may process necessary transaction information when a student makes an online payment.",
      "Any external service provider involved in such processing is responsible for handling information according to its applicable privacy policy and terms.",
      "MAKTECH Institute does not authorize external service providers to use student academic information for unrelated purposes.",
      "Users are encouraged to review the privacy policies of external services when using their platforms.",
    ],
  },
  {
    id: "childrens-privacy",
    number: "10",
    title: "Children's Privacy",
    paragraphs: [
      "MAKTECH Institute may provide educational programs and learning opportunities for children and young learners.",
      "We recognize the importance of protecting children's personal information.",
      "Where a course or service involves children, we may collect necessary information from a parent or legal guardian or seek appropriate parental or guardian consent where required.",
      "We use children's information only for relevant educational, academic, administrative, and safety-related purposes.",
      "Parents or legal guardians may contact us regarding the personal information provided for their children.",
    ],
  },
  {
    id: "changes-to-policy",
    number: "11",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "MAKTECH Institute may update this Privacy Policy when necessary due to changes in our educational services, website functionality, institutional practices, or applicable legal requirements.",
      "Any updated version will be published on this page with a revised Last Update date.",
      "We encourage students and website visitors to review this page periodically to stay informed about how their information is handled.",
    ],
  },
  {
    id: "contact-us-about-privacy",
    number: "12",
    title: "Contact Us About Privacy",
    description:
      "If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact MAKTECH Institute through our official communication channels.",
    contactItems: [
      {
        iconType: "office",
        label: "Institute:",
        text: "MAKTECH Institute",
      },
      {
        iconType: "shield",
        label: "Website:",
        text: "https://maktechinstitute.com",
      },
      {
        iconType: "office",
        label: "Contact:",
        text: "Please visit our official Contact Us page for the latest contact details.",
      },
    ],
    paragraphs: [
      "We will make reasonable efforts to review and respond to privacy-related inquiries.",
      "MAKTECH Institute — Privacy & Data Protection. We are committed to respecting student privacy and using personal information responsibly for educational and academic purposes.",
    ],
  },
];

export const mockPrivacySectionsBn: PrivacySectionDto[] = [
  {
    id: "introduction",
    number: "০১",
    title: "ভূমিকা",
    paragraphs: [
      "ম্যাকটেক ইনস্টিটিউটে আমরা আপনার গোপনীয়তাকে সম্মান করি এবং আপনার ব্যক্তিগত তথ্য সুরক্ষায় প্রতিশ্রুতিবদ্ধ।",
      "এই প্রাইভেসি পলিসি ব্যাখ্যা করে, আপনি আমাদের ওয়েবসাইট দেখলে, কোর্সে নিবন্ধন করলে, শিক্ষা কার্যক্রমে ভর্তি হলে, অথবা অনলাইন ও অফলাইন শিক্ষা সেবা ব্যবহার করলে ম্যাকটেক ইনস্টিটিউট কীভাবে তথ্য সংগ্রহ, ব্যবহার, সংরক্ষণ ও সুরক্ষা করে।",
      "শিক্ষার্থীর তথ্য সংগ্রহের মূল উদ্দেশ্য একাডেমিক কার্যক্রম পরিচালনা এবং শিক্ষা সেবা কার্যকরভাবে দেওয়া। আমরা ব্যক্তিগত তথ্য দায়িত্বশীলভাবে ব্যবহার এবং তার গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ।",
      "আমাদের ওয়েবসাইট ব্যবহার বা কোর্সে ভর্তির মাধ্যমে আপনি এই প্রাইভেসি পলিসি সম্পর্কে অবগত হচ্ছেন।",
    ],
  },
  {
    id: "information-we-collect",
    number: "০২",
    title: "আমরা যেসব তথ্য সংগ্রহ করি",
    description:
      "শিক্ষা সেবা দিতে এবং একাডেমিক কার্যক্রম পরিচালনা করতে আমরা নিম্নলিখিত তথ্য সংগ্রহ করতে পারি:",
    bulletPoints: [
      {
        label: "ব্যক্তিগত তথ্য:",
        text: " পূর্ণ নাম, ফোন নম্বর, ইমেইল ঠিকানা এবং প্রয়োজনে নিবন্ধনের সময় দেওয়া ঠিকানা বা অন্যান্য তথ্য।",
      },
      {
        label: "অ্যাকাউন্ট তথ্য:",
        text: " স্টুডেন্ট অ্যাকাউন্টের বিবরণ, লগইন তথ্য এবং অ্যাকাউন্ট নিবন্ধনের তথ্য।",
      },
      {
        label: "একাডেমিক তথ্য:",
        text: " কোর্সে ভর্তির বিবরণ, উপস্থিতি ও অংশগ্রহণের রেকর্ড, শেখার অগ্রগতি ও মূল্যায়নের ফল, অ্যাসাইনমেন্ট, প্রজেক্ট, একাডেমিক পারফরম্যান্স এবং কোর্স ও শিক্ষা কার্যক্রম সংক্রান্ত যোগাযোগ।",
      },
      {
        label: "পেমেন্ট তথ্য:",
        text: " পেমেন্ট স্ট্যাটাস ও লেনদেনের রেকর্ড, কোর্স ফি ও পেমেন্ট ইতিহাস এবং প্রাসঙ্গিক লেনদেন রেফারেন্স।",
      },
      {
        label: "প্রযুক্তিগত তথ্য:",
        text: " ব্রাউজার ও ডিভাইসের তথ্য, ওয়েবসাইট ব্যবহারের তথ্য এবং সংগ্রহ করা হলে সাধারণ প্রযুক্তিগত ও ডায়াগনস্টিক তথ্য।",
      },
    ],
    paragraphs: [
      "অনলাইন পেমেন্টের ক্ষেত্রে প্রয়োজনীয় লেনদেন তথ্য সংশ্লিষ্ট পেমেন্ট সেবা প্রদানকারী বা আর্থিক প্রতিষ্ঠান প্রক্রিয়া করতে পারে। অনুমোদিত পেমেন্ট সিস্টেমে স্পষ্টভাবে প্রয়োজন এবং নিরাপদভাবে সমর্থিত না হলে ম্যাকটেক ইনস্টিটিউট সংবেদনশীল কার্ড বা ব্যাংকিং তথ্য সংগ্রহ বা সংরক্ষণ করতে চায় না।",
      "আমরা শুধু শিক্ষা ও পরিচালন কার্যক্রমের জন্য যৌক্তিকভাবে প্রয়োজনীয় তথ্যই সংগ্রহ করি।",
    ],
  },
  {
    id: "how-we-use-information",
    number: "০৩",
    title: "তথ্যের ব্যবহার",
    description:
      "ম্যাকটেক ইনস্টিটিউট সংগৃহীত তথ্য শুধু একাডেমিক, শিক্ষামূলক এবং সরাসরি সম্পর্কিত প্রাতিষ্ঠানিক কাজে ব্যবহার করে। আপনার তথ্য ব্যবহার করা হতে পারে:",
    bulletPoints: [
      { text: "শিক্ষার্থী নিবন্ধন ও স্টুডেন্ট অ্যাকাউন্ট পরিচালনা করতে।" },
      { text: "কোর্সে ভর্তি ও অ্যাডমিশন প্রক্রিয়া সম্পন্ন করতে।" },
      { text: "অনলাইন ও অফলাইন ক্লাস পরিচালনা করতে।" },
      { text: "উপস্থিতি ও একাডেমিক রেকর্ড রাখতে।" },
      { text: "শিক্ষার্থীর অগ্রগতি ও পারফরম্যান্স দেখতে।" },
      { text: "অ্যাসাইনমেন্ট, প্রজেক্ট ও মূল্যায়ন পরিচালনা করতে।" },
      { text: "কোর্স উপকরণ ও শেখার সহায়তা দিতে।" },
      { text: "ক্লাসের সময়সূচি, নোটিশ ও একাডেমিক আপডেট জানাতে।" },
      { text: "কোর্স ফি ও পেমেন্ট রেকর্ড পরিচালনা করতে।" },
      { text: "শিক্ষার্থী সহায়তা দিতে এবং একাডেমিক প্রশ্নের উত্তর দিতে।" },
      { text: "কোর্স শেষে যোগ্য শিক্ষার্থীদের সনদ দিতে।" },
      { text: "প্রযোজ্য ক্ষেত্রে ক্যারিয়ার গাইডেন্স ও অন্যান্য শিক্ষা সহায়তা দিতে।" },
      { text: "ওয়েবসাইট ও শিক্ষা সেবার নিরাপত্তা ও সঠিক পরিচালনা নিশ্চিত করতে।" },
    ],
    paragraphs: [
      "আমরা শিক্ষার্থীর তথ্য অপ্রাসঙ্গিক বাণিজ্যিক বা প্রচারমূলক কাজে ব্যবহার করি না।",
    ],
  },
  {
    id: "cookies-and-tracking",
    number: "০৪",
    title: "কুকিজ ও ট্র্যাকিং প্রযুক্তি",
    paragraphs: [
      "ওয়েবসাইটের কার্যকারিতা রাখতে, ব্যবহারকারীর পছন্দ মনে রাখতে, লগইন সেশন পরিচালনা করতে এবং ব্রাউজিং অভিজ্ঞতা উন্নত করতে আমাদের ওয়েবসাইট কুকিজ ও সমজাতীয় প্রযুক্তি ব্যবহার করতে পারে।",
      "এসব প্রযুক্তি সাধারণ ওয়েবসাইট ব্যবহার বুঝতে এবং প্রযুক্তিগত সমস্যা শনাক্ত করতে সাহায্য করতে পারে।",
      "আপনি ব্রাউজার সেটিংস থেকে কুকিজ নিয়ন্ত্রণ বা বন্ধ করতে পারেন। তবে কিছু কুকিজ বন্ধ করলে ওয়েবসাইটের কিছু ফিচার বা কার্যকারিতা প্রভাবিত হতে পারে।",
      "প্রয়োজন হলে প্রযোজ্য কুকি তথ্য ও সম্মতির সুযোগ ব্যবহারকারীদের দেওয়া হবে।",
    ],
  },
  {
    id: "how-we-share-information",
    number: "০৫",
    title: "তথ্য শেয়ারিং",
    paragraphs: [
      "ম্যাকটেক ইনস্টিটিউট শিক্ষার্থীর তথ্যের গোপনীয়তা ও সুরক্ষাকে সম্মান করে।",
      "আমরা শিক্ষার্থীর ব্যক্তিগত বা একাডেমিক তথ্য বাইরের, বাণিজ্যিক, বিজ্ঞাপন বা অপ্রাসঙ্গিক উদ্দেশ্যে তৃতীয় পক্ষের কাছে বিক্রি, ভাড়া বা শেয়ার করি না।",
      "শিক্ষার্থীর তথ্য প্রতিষ্ঠানের একাডেমিক ও শিক্ষামূলক কাজে অভ্যন্তরীণভাবে ব্যবহার করা হয়, যার মধ্যে রয়েছে কোর্সে ভর্তি ও নিবন্ধন, ক্লাস পরিচালনা ও উপস্থিতি, একাডেমিক রেকর্ড ও পারফরম্যান্স, শিক্ষার্থী যোগাযোগ ও শেখার সহায়তা এবং কোর্স প্রশাসন।",
      "শিক্ষার্থী অনলাইন পেমেন্ট করলে সংশ্লিষ্ট পেমেন্ট গেটওয়ে, ব্যাংক বা আর্থিক সেবা প্রদানকারী পেমেন্ট সম্পন্ন ও যাচাইয়ের জন্য প্রয়োজনীয় লেনদেন তথ্য প্রক্রিয়া করতে পারে। এই প্রক্রিয়া শুধু পেমেন্ট-সংক্রান্ত উদ্দেশ্যে সীমাবদ্ধ এবং সংশ্লিষ্ট প্রদানকারীর গোপনীয়তা ও নিরাপত্তা নীতির অধীন।",
      "প্রযোজ্য আইন বা বৈধ আইনি অনুরোধ থাকলেও তথ্য প্রকাশ করা হতে পারে।",
    ],
  },
  {
    id: "data-storage-and-security",
    number: "০৬",
    title: "তথ্য সংরক্ষণ ও নিরাপত্তা",
    paragraphs: [
      "ম্যাকটেক ইনস্টিটিউট অননুমোদিত প্রবেশ, পরিবর্তন, অপব্যবহার, ক্ষতি বা প্রকাশ থেকে ব্যক্তিগত ও একাডেমিক তথ্য রক্ষায় যৌক্তিক পদক্ষেপ নেয়।",
      "আমরা নিশ্চিত করতে চাই যে শিক্ষার্থীর তথ্য শুধু সেই অনুমোদিত কর্মীদের কাছেই থাকবে, যাদের বৈধ একাডেমিক বা প্রাতিষ্ঠানিক দায়িত্বের জন্য তা প্রয়োজন।",
      "শিক্ষার্থী অ্যাকাউন্ট ও রেকর্ডের গোপনীয়তা ও নিরাপত্তা রাখতেও আমরা যৌক্তিক ব্যবস্থা নিই।",
      "তবে কোনো ওয়েবসাইট, ডিজিটাল প্ল্যাটফর্ম বা ইলেকট্রনিক সংরক্ষণ ব্যবস্থা পূর্ণ নিরাপত্তার নিশ্চয়তা দিতে পারে না। তাই সব সম্ভাব্য ঝুঁকির বিরুদ্ধে নিরঙ্কুশ সুরক্ষার নিশ্চয়তা দেওয়া সম্ভব নয়।",
    ],
  },
  {
    id: "data-retention",
    number: "০৭",
    title: "তথ্য সংরক্ষণের মেয়াদ",
    description:
      "ম্যাকটেক ইনস্টিটিউট শিক্ষার্থীর তথ্য শুধু একাডেমিক, শিক্ষামূলক, প্রশাসনিক এবং বৈধ প্রাতিষ্ঠানিক উদ্দেশ্য পূরণের জন্য যতদিন প্রয়োজন ততদিন রাখে। তথ্য রাখা হতে পারে:",
    bulletPoints: [
      { text: "শিক্ষার্থীর ভর্তি ও নিবন্ধন রেকর্ড রাখতে।" },
      { text: "একাডেমিক ফল, উপস্থিতি ও কোর্স সমাপ্তির রেকর্ড সংরক্ষণ করতে।" },
      { text: "পেমেন্ট ও লেনদেনের রেকর্ড রাখতে।" },
      { text: "প্রযোজ্য ক্ষেত্রে চলমান শিক্ষা সহায়তা দিতে।" },
      { text: "প্রযোজ্য আইনি বা নিয়ন্ত্রক বাধ্যবাধকতা পূরণ করতে।" },
      { text: "বিরোধ নিষ্পত্তি বা বৈধ প্রাতিষ্ঠানিক বিষয় মোকাবিলা করতে।" },
    ],
    paragraphs: [
      "ব্যক্তিগত তথ্য আর প্রয়োজন না হলে, উপযুক্ত ও আইনত অনুমোদিত ক্ষেত্রে আমরা তা নিরাপদে মুছে ফেলা, ধ্বংস করা বা পরিচয়হীন করার যৌক্তিক পদক্ষেপ নেব।",
    ],
  },
  {
    id: "your-privacy-rights",
    number: "০৮",
    title: "আপনার অধিকার",
    description:
      "আপনার ব্যক্তিগত তথ্য নিয়ে আপনার অধিকারকে আমরা সম্মান করি। প্রযোজ্য আইন ও তথ্যের ধরন অনুযায়ী আপনি:",
    bulletPoints: [
      { text: "নিজের ব্যক্তিগত তথ্যে প্রবেশাধিকার চাইতে পারেন।" },
      { text: "ভুল বা অসম্পূর্ণ তথ্য সংশোধনের অনুরোধ করতে পারেন।" },
      { text: "প্রযোজ্য ক্ষেত্রে ব্যক্তিগত তথ্য মুছে ফেলার অনুরোধ করতে পারেন।" },
      { text: "তথ্য কীভাবে সংগ্রহ ও ব্যবহার হয়, সে বিষয়ে প্রশ্ন করতে পারেন।" },
      { text: "ব্যক্তিগত তথ্য পরিচালনা নিয়ে উদ্বেগ জানাতে পারেন।" },
    ],
    callout: {
      text: "গোপনীয়তা-সংক্রান্ত অনুরোধের জন্য ওয়েবসাইটে প্রকাশিত অফিসিয়াল যোগাযোগ তথ্যের মাধ্যমে ম্যাকটেক ইনস্টিটিউটের সাথে যোগাযোগ করুন। প্রযোজ্য শর্ত ও প্রাতিষ্ঠানিক দায়িত্ব অনুযায়ী আমরা যৌক্তিক অনুরোধ পর্যালোচনা করে উত্তর দেব।",
    },
  },
  {
    id: "third-party-services",
    number: "০৯",
    title: "তৃতীয় পক্ষের সেবা",
    paragraphs: [
      "ওয়েবসাইটের কার্যকারিতা, যোগাযোগ, অনলাইন শিক্ষা বা পেমেন্ট প্রক্রিয়ার জন্য প্রয়োজন হলে আমাদের ওয়েবসাইট বা শিক্ষা সেবা বাইরের প্রযুক্তিগত সেবা ব্যবহার করতে পারে।",
      "উদাহরণস্বরূপ, শিক্ষার্থী অনলাইন পেমেন্ট করলে অনলাইন পেমেন্ট প্রদানকারী বা আর্থিক প্রতিষ্ঠান প্রয়োজনীয় লেনদেন তথ্য প্রক্রিয়া করতে পারে।",
      "এমন প্রক্রিয়ায় যুক্ত যেকোনো বাইরের সেবা প্রদানকারী তাদের প্রযোজ্য প্রাইভেসি পলিসি ও শর্ত অনুযায়ী তথ্য পরিচালনার জন্য দায়ী।",
      "ম্যাকটেক ইনস্টিটিউট বাইরের সেবা প্রদানকারীদের শিক্ষার্থীর একাডেমিক তথ্য অপ্রাসঙ্গিক কাজে ব্যবহারের অনুমতি দেয় না।",
      "বাইরের সেবা ব্যবহারের সময় ব্যবহারকারীদের সেই প্ল্যাটফর্মের প্রাইভেসি পলিসি পড়ার পরামর্শ দেওয়া হচ্ছে।",
    ],
  },
  {
    id: "childrens-privacy",
    number: "১০",
    title: "শিশুদের তথ্যের সুরক্ষা",
    paragraphs: [
      "ম্যাকটেক ইনস্টিটিউট শিশু ও তরুণ শিক্ষার্থীদের জন্য শিক্ষা কার্যক্রম ও শেখার সুযোগ দিতে পারে।",
      "শিশুদের ব্যক্তিগত তথ্য সুরক্ষার গুরুত্ব আমরা স্বীকার করি।",
      "কোনো কোর্স বা সেবায় শিশুরা যুক্ত থাকলে আমরা অভিভাবক বা আইনি অভিভাবকের কাছ থেকে প্রয়োজনীয় তথ্য নিতে পারি, অথবা প্রয়োজন হলে উপযুক্ত সম্মতি চাইতে পারি।",
      "শিশুদের তথ্য শুধু প্রাসঙ্গিক শিক্ষা, একাডেমিক, প্রশাসনিক ও নিরাপত্তা-সংক্রান্ত কাজে ব্যবহার করা হয়।",
      "শিশুদের জন্য দেওয়া ব্যক্তিগত তথ্য নিয়ে অভিভাবক বা আইনি অভিভাবক আমাদের সাথে যোগাযোগ করতে পারেন।",
    ],
  },
  {
    id: "changes-to-policy",
    number: "১১",
    title: "নীতিমালায় পরিবর্তন",
    paragraphs: [
      "শিক্ষা সেবা, ওয়েবসাইটের কার্যকারিতা, প্রাতিষ্ঠানিক রীতি বা প্রযোজ্য আইনি শর্ত বদলালে প্রয়োজনে ম্যাকটেক ইনস্টিটিউট এই প্রাইভেসি পলিসি হালনাগাদ করতে পারে।",
      "হালনাগাদ সংস্করণ সংশোধিত সর্বশেষ আপডেট তারিখসহ এই পেজে প্রকাশ করা হবে।",
      "তথ্য কীভাবে পরিচালিত হচ্ছে তা জানতে শিক্ষার্থী ও ওয়েবসাইট দর্শকদের সময় সময় এই পেজ দেখার পরামর্শ দেওয়া হচ্ছে।",
    ],
  },
  {
    id: "contact-us-about-privacy",
    number: "১২",
    title: "গোপনীয়তা নিয়ে যোগাযোগ",
    description:
      "এই প্রাইভেসি পলিসি বা আপনার ব্যক্তিগত তথ্য পরিচালনা নিয়ে কোনো প্রশ্ন, উদ্বেগ বা অনুরোধ থাকলে অফিসিয়াল যোগাযোগ মাধ্যমে ম্যাকটেক ইনস্টিটিউটের সাথে যোগাযোগ করুন।",
    contactItems: [
      {
        iconType: "office",
        label: "প্রতিষ্ঠান:",
        text: "ম্যাকটেক ইনস্টিটিউট",
      },
      {
        iconType: "shield",
        label: "ওয়েবসাইট:",
        text: "https://maktechinstitute.com",
      },
      {
        iconType: "office",
        label: "যোগাযোগ:",
        text: "সর্বশেষ যোগাযোগের তথ্যের জন্য আমাদের অফিসিয়াল যোগাযোগ পেজ দেখুন।",
      },
    ],
    paragraphs: [
      "গোপনীয়তা-সংক্রান্ত জিজ্ঞাসার উত্তর দিতে আমরা যৌক্তিক চেষ্টা করব।",
      "ম্যাকটেক ইনস্টিটিউট — প্রাইভেসি ও ডেটা প্রটেকশন। আমরা শিক্ষার্থীর গোপনীয়তাকে সম্মান করতে এবং শিক্ষা ও একাডেমিক কাজে ব্যক্তিগত তথ্য দায়িত্বশীলভাবে ব্যবহার করতে প্রতিশ্রুতিবদ্ধ।",
    ],
  },
];
