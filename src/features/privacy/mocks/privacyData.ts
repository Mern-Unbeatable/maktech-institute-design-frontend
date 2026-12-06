import { PrivacyMetadataDto, PrivacySectionDto } from "../types";

export const mockPrivacyMetadataEn: PrivacyMetadataDto = {
  lastUpdated: "October 24, 2024",
  readTime: "Approx. 8 min read",
  policyCode: "MT-PRIV-2024-V2",
  documentVersion: "3.4.2",
  refCode: "MT-PRIV-2024",
};

export const mockPrivacyMetadataBn: PrivacyMetadataDto = {
  lastUpdated: "২৪ অক্টোবর, ২০২৪",
  readTime: "আনুমানিক ৮ মিনিট পাঠ",
  policyCode: "MT-PRIV-2024-V2",
  documentVersion: "৩.৪.২",
  refCode: "MT-PRIV-2024",
};

export const mockPrivacySectionsEn: PrivacySectionDto[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    paragraphs: [
      "MakTech Institute respects your privacy and is committed to handling your personal information responsibly. This Privacy Policy explains how information may be collected, used, stored, and shared when you access our website, register for courses, or use our learning services.",
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    description: "Depending on how you use our services, we may collect the following information:",
    bulletPoints: [
      {
        label: "Personal Information:",
        text: " Name, email address, phone number, and other details you provide when registering or submitting a form.",
      },
      {
        label: "Account Information:",
        text: " Login credentials and information associated with your student account.",
      },
      {
        label: "Course Information:",
        text: " Enrollment details, course progress, and learning activity where applicable.",
      },
      {
        label: "Payment Information:",
        text: " Transaction records and payment status. Payment card or financial details should be handled by the relevant payment provider where applicable.",
      },
      {
        label: "Technical Information:",
        text: " Device, browser, usage, and diagnostic information collected through appropriate technologies.",
      },
    ],
  },
  {
    id: "how-we-use-information",
    number: "03",
    title: "How We Use Your Information",
    description: "We may use collected information to:",
    bulletPoints: [
      { text: "Create and manage student accounts." },
      { text: "Process course enrollments and payments." },
      { text: "Provide access to courses, learning materials, and student services." },
      { text: "Respond to questions and support requests." },
      { text: "Send important service-related notifications." },
      { text: "Improve website functionality and the learning experience." },
      { text: "Prevent fraud, protect accounts, and maintain platform security." },
      { text: "Send promotional communications where permitted and, when required, with your consent." },
    ],
  },
  {
    id: "cookies-and-tracking",
    number: "04",
    title: "Cookies & Tracking Technologies",
    paragraphs: [
      "Our website may use cookies and similar technologies to maintain sessions, remember preferences, understand website usage, and improve functionality.",
      "Users should be informed about applicable cookie categories and available consent or preference controls where required by law.",
    ],
  },
  {
    id: "how-we-share-information",
    number: "05",
    title: "How We Share Information",
    paragraphs: [
      "MakTech Institute does not treat personal information as something to share indiscriminately. Information may be shared with authorized service providers when necessary to operate the platform, process payments, deliver communications, or maintain security.",
      "Information may also be disclosed when required by applicable law or when necessary to protect legitimate rights and safety.",
      "Any additional sharing practices must be clearly explained in the final policy.",
    ],
  },
  {
    id: "data-storage-and-security",
    number: "06",
    title: "Data Storage & Security",
    paragraphs: [
      "We take reasonable measures to protect personal information against unauthorized access, loss, misuse, and disclosure.",
      "However, no online system can guarantee absolute security. Access to personal information should be restricted to authorized individuals and service providers who need it for legitimate purposes.",
    ],
  },
  {
    id: "data-retention",
    number: "07",
    title: "Data Retention",
    paragraphs: [
      "Personal information is retained only for as long as necessary to fulfill the purposes described in this policy, comply with applicable legal obligations, resolve disputes, and maintain appropriate business records.",
      "Actual retention periods should be defined according to the institute's operational and legal requirements.",
    ],
  },
  {
    id: "your-privacy-rights",
    number: "08",
    title: "Your Privacy Rights",
    description: "Depending on applicable law, users may have the right to:",
    bulletPoints: [
      { text: "Request access to their personal information." },
      { text: "Ask for inaccurate information to be corrected." },
      { text: "Request deletion of certain information." },
      { text: "Withdraw consent where processing is based on consent." },
      { text: "Opt out of promotional communications." },
      { text: "Raise questions or concerns about how their information is handled." },
    ],
    callout: {
      text: "Users can exercise these rights through our Data Protection Officer at privacy@maktechinstitute.com or via their verified student dashboard settings.",
      emails: ["privacy@maktechinstitute.com"],
    },
  },
  {
    id: "third-party-services",
    number: "09",
    title: "Third-Party Services",
    paragraphs: [
      "Our website may link to or integrate with third-party services, such as payment providers, video platforms, analytics tools, or social media services.",
      "These services may process information according to their own privacy policies. Users should review those policies when using third-party services.",
    ],
  },
  {
    id: "childrens-privacy",
    number: "10",
    title: "Children's Privacy",
    paragraphs: [
      "Our services should be used in accordance with applicable age requirements and laws. Where personal information relating to children is collected, appropriate safeguards and parental or guardian consent must be applied when legally required.",
    ],
  },
  {
    id: "changes-to-policy",
    number: "11",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy when our services, data practices, or legal requirements change.",
      "The latest revision date should be displayed at the top of this page. Where required, significant changes should be communicated to affected users.",
    ],
  },
  {
    id: "contact-us-about-privacy",
    number: "12",
    title: "Contact Us About Privacy",
    description:
      "If you have questions or requests relating to this Privacy Policy, contact MakTech Institute using the official contact details published on our website:",
    contactItems: [
      {
        iconType: "shield",
        label: "Data Protection & Privacy Desk:",
        text: "privacy@maktechinstitute.com or contact@maktechinstitute.com",
        emails: ["privacy@maktechinstitute.com", "contact@maktechinstitute.com"],
      },
      {
        iconType: "office",
        label: "Office:",
        text: "Corporate Compliance Office, MakTech Institute.",
      },
    ],
  },
];

export const mockPrivacySectionsBn: PrivacySectionDto[] = [
  {
    id: "introduction",
    number: "০১",
    title: "ভূমিকা (Introduction)",
    paragraphs: [
      "ম্যাকটেক ইনস্টিটিউট আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে সম্মান করে এবং তা দায়িত্বশীলভাবে পরিচালনা করতে অঙ্গীকারবদ্ধ। আমাদের ওয়েবসাইট পরিদর্শন, কোর্সে ভর্তি কিংবা শিক্ষা সেবাসমূহ ব্যবহারের সময় কীভাবে তথ্য সংগ্রহ, ব্যবহার, সংরক্ষণ ও শেয়ার করা হতে পারে—তা এই গোপনীয়তা নীতিমালায় ব্যাখ্যা করা হয়েছে।",
    ],
  },
  {
    id: "information-we-collect",
    number: "০২",
    title: "আমরা যেসব তথ্য সংগ্রহ করি (Information We Collect)",
    description: "আমাদের সেবাসমূহ ব্যবহারের ধরন অনুযায়ী আমরা নিম্নবর্ণিত তথ্যসমূহ সংগ্রহ করতে পারি:",
    bulletPoints: [
      {
        label: "ব্যক্তিগত তথ্য:",
        text: " নাম, ইমেইল ঠিকানা, ফোন নম্বর এবং রেজিস্ট্রেশন বা ফর্ম পূরণের সময় প্রদত্ত অন্যান্য তথ্য।",
      },
      {
        label: "অ্যাকাউন্ট তথ্য:",
        text: " লগইন ক্রেডেনশিয়াল এবং আপনার স্টুডেন্ট অ্যাকাউন্টের সাথে সম্পর্কিত তথ্যাবলি।",
      },
      {
        label: "কোর্স সংক্রান্ত তথ্য:",
        text: " কোর্সে ভর্তির বিবরণ, অগ্রগতি এবং প্রাসঙ্গিক ক্ষেত্রে লার্নিং অ্যাক্টিভিটি।",
      },
      {
        label: "পেমেন্ট সংক্রান্ত তথ্য:",
        text: " লেনদেনের রেকর্ড এবং পেমেন্ট স্ট্যাটাস। কার্ড বা সংবেদনশীল ব্যাংকিং তথ্য অনুমোদিত পেমেন্ট গেটওয়ে দ্বারা সুরক্ষিতভাবে পরিচালিত হয়।",
      },
      {
        label: "প্রযুক্তিগত তথ্য:",
        text: " ব্রাউজারের ধরন, ডিভাইস, ব্যবহার এবং ডায়াগনস্টিক তথ্য যা কুকি ও স্ট্যান্ডার্ড প্রযুক্তির মাধ্যমে সংগৃহীত হয়।",
      },
    ],
  },
  {
    id: "how-we-use-information",
    number: "০৩",
    title: "তথ্যের ব্যবহার প্রক্রিয়া (How We Use Your Information)",
    description: "সংগৃহীত তথ্যসমূহ আমরা নিম্নলিখিত উদ্দেশ্যে ব্যবহার করতে পারি:",
    bulletPoints: [
      { text: "শিক্ষার্থী অ্যাকাউন্ট তৈরি ও পরিচালনা করতে।" },
      { text: "কোর্সে ভর্তি ও পেমেন্ট প্রসেসিং সম্পন্ন করতে।" },
      { text: "কোর্স রিসোর্স, ম্যাটেরিয়াল এবং স্টুডেন্ট সেবায় প্রবেশাধিকার নিশ্চিত করতে।" },
      { text: "প্রশ্ন বা সাপোর্ট রিকোয়েস্টের দ্রুত উত্তর প্রদান করতে।" },
      { text: "জরুরি অ্যাকাডেমিক নোটিফিকেশন পাঠাতে।" },
      { text: "ওয়েবসাইটের কার্যকারিতা এবং শেখার অভিজ্ঞতা উন্নত করতে।" },
      { text: "প্রতারণা প্রতিরোধ ও প্ল্যাটফর্মের সাইবার নিরাপত্তা নিশ্চিত করতে।" },
      { text: "প্রযোজ্য ক্ষেত্রে এবং আপনার সম্মতি সাপেক্ষে প্রমোশনাল বার্তা পাঠাতে।" },
    ],
  },
  {
    id: "cookies-and-tracking",
    number: "০৪",
    title: "কুকিজ ও ট্র্যাকিং প্রযুক্তি (Cookies & Tracking)",
    paragraphs: [
      "আমাদের ওয়েবসাইট সেশন সচল রাখতে, ইউজার প্রেফারেন্স মনে রাখতে এবং ব্যবহারকারীর অভিজ্ঞতা উন্নত করতে কুকিজ ও সমজাতীয় প্রযুক্তি ব্যবহার করতে পারে।",
      "আইনি বাধ্যবাধকতা সাপেক্ষে ব্যবহারকারীদের প্রযোজ্য কুকি ক্যাটাগরি এবং কনসেন্ট বা প্রেফারেন্স কন্ট্রোল সম্পর্কে স্পষ্ট ধারণা দেওয়া হবে।",
    ],
  },
  {
    id: "how-we-share-information",
    number: "০৫",
    title: "তথ্য শেয়ারিং নীতিমালা (How We Share Information)",
    paragraphs: [
      "ম্যাকটেক ইনস্টিটিউট ব্যক্তিগত তথ্য যথেচ্ছভাবে শেয়ার করে না। প্ল্যাটফর্ম পরিচালনা, পেমেন্ট প্রসেসিং, মেসেজিং এবং নিরাপত্তা রক্ষার জন্য কেবল অনুমোদিত সার্ভিস প্রোভাইডারদের সাথে প্রয়োজনীয় তথ্য শেয়ার করা হতে পারে।",
      "আইনি বাধ্যবাধকতা থাকলে কিংবা বৈধ অধিকার ও নিরাপত্তা সুরক্ষার স্বার্থে প্রযোজ্য ক্ষেত্রে তথ্য প্রকাশ করা হতে পারে।",
    ],
  },
  {
    id: "data-storage-and-security",
    number: "০৬",
    title: "তথ্য সংরক্ষণ ও নিরাপত্তা (Data Storage & Security)",
    paragraphs: [
      "অননুমোদিত অ্যাক্সেস, ক্ষতি, অপব্যবহার ও তথ্য ফাঁস রোধে আমরা যৌক্তিক কারিগরি ও প্রাতিষ্ঠানিক নিরাপত্তা ব্যবস্থা গ্রহণ করি।",
      "তবে অনলাইন ব্যবস্থায় শতভাগ নিরাপত্তার নিশ্চয়তা দেওয়া অসম্ভব। কেবল বৈধ প্রয়োজনে অনুমোদিত দায়িত্বপ্রাপ্ত ব্যক্তিরাই তথ্যে প্রবেশাধিকার পেয়ে থাকেন।",
    ],
  },
  {
    id: "data-retention",
    number: "০৭",
    title: "তথ্য সংরক্ষণের মেয়াদ (Data Retention)",
    paragraphs: [
      "এই নীতিমালায় বর্ণিত উদ্দেশ্য পূরণ, আইনি বাধ্যবাধকতা পালন, বিরোধ নিষ্পত্তি এবং প্রাতিষ্ঠানিক রেকর্ড সংরক্ষণের জন্য যতটুকু সময় প্রয়োজন, কেবল ততটুকুই তথ্য সংরক্ষণ করা হয়।",
    ],
  },
  {
    id: "your-privacy-rights",
    number: "০৮",
    title: "আপনার অধিকারসমূহ (Your Privacy Rights)",
    description: "প্রযোজ্য আইনের আওতায় শিক্ষার্থীদের নিম্নলিখিত অধিকারসমূহ থাকতে পারে:",
    bulletPoints: [
      { text: "নিজের সংরক্ষিত ব্যক্তিগত তথ্যে প্রবেশাধিকার চাওয়া।" },
      { text: "ভুল তথ্য সংশোধনের জন্য অনুরোধ করা।" },
      { text: "নির্দিষ্ট তথ্য মুছে ফেলার আবেদন করা।" },
      { text: "প্রদত্ত সম্মতি যেকোনো সময় প্রত্যাহার করা।" },
      { text: "মার্কেটিং ও প্রমোশনাল যোগাযোগ থেকে অপ্ট-আউট করা।" },
    ],
    callout: {
      text: "শিক্ষার্থীরা আমাদের ডেটা প্রটেকশন অফিসারের সাথে privacy@maktechinstitute.com ঠিকানায় যোগাযোগের মাধ্যমে অথবা স্টুডেন্ট ড্যাশবোর্ড সেটিংস থেকে এই অধিকারগুলো প্রয়োগ করতে পারেন।",
      emails: ["privacy@maktechinstitute.com"],
    },
  },
  {
    id: "third-party-services",
    number: "০৯",
    title: "তৃতীয় পক্ষের সেবাসমূহ (Third-Party Services)",
    paragraphs: [
      "আমাদের ওয়েবসাইটে থার্ড-পার্টি সার্ভিস যেমন পেমেন্ট গেটওয়ে, ভিডিও হোস্টিং বা অ্যানালিটিক্স টুলের সংযোগ থাকতে পারে।",
      "এই সার্ভিসগুলো তাদের নিজস্ব প্রাইভেসি পলিসি অনুযায়ী পরিচালিত হয়। শিক্ষার্থীদের সেগুলো পর্যালোচনা করার পরামর্শ দেওয়া হচ্ছে।",
    ],
  },
  {
    id: "childrens-privacy",
    number: "১০",
    title: "শিশুদের তথ্যের সুরক্ষা (Children's Privacy)",
    paragraphs: [
      "আমাদের সেবাসমূহ প্রাসঙ্গিক বয়স সংক্রান্ত আইন ও নিয়মাবলি মেনে পরিচালিত হয়। অপ্রাপ্তবয়স্কদের ক্ষেত্রে প্রযোজ্য আইনি বিধান অনুযায়ী অভিভাবকের সম্মতি ও বিশেষ সুরক্ষা ব্যবস্থা নিশ্চিত করা হয়।",
    ],
  },
  {
    id: "changes-to-policy",
    number: "১১",
    title: "নীতিমালায় পরিবর্তন (Changes to This Policy)",
    paragraphs: [
      "প্রয়োজন অনুযায়ী যেকোনো সময় আমরা এই প্রাইভেসি পলিসি পরিমার্জন বা হালনাগাদ করতে পারি।",
      "সর্বশেষ আপডেটের তারিখ পেজের শীর্ষে প্রদর্শিত হবে। কোনো তাৎপর্যপূর্ণ পরিবর্তন আনা হলে শিক্ষার্থীদের অবহিত করা হবে।",
    ],
  },
  {
    id: "contact-us-about-privacy",
    number: "১২",
    title: "যোগাযোগের ঠিকানা (Contact Us About Privacy)",
    description:
      "এই প্রাইভেসি পলিসি সম্পর্কে কোনো প্রশ্ন বা অনুসন্ধানের জন্য অফিসিয়াল যোগাযোগের মাধ্যম ব্যবহার করুন:",
    contactItems: [
      {
        iconType: "shield",
        label: "ডেটা প্রোটেকশন ও প্রাইভেসি ডেস্ক:",
        text: "privacy@maktechinstitute.com অথবা contact@maktechinstitute.com",
        emails: ["privacy@maktechinstitute.com", "contact@maktechinstitute.com"],
      },
      {
        iconType: "office",
        label: "অফিস:",
        text: "কর্পোরেট কমপ্লায়েন্স অফিস, ম্যাকটেক ইনস্টিটিউট।",
      },
    ],
  },
];

