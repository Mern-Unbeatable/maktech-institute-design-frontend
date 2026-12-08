import type { SaeCircularDto, SaeLandingPageDataDto } from "../types";

/** 18 December 2026, 7:00 PM BST (UTC+6) */
const BATCH_START_AT = "2026-12-18T19:00:00+06:00";

/** Circular entries are institution names / vacancy breakdowns — identical in both locales. */
const CIRCULARS: SaeCircularDto[] = [
  {
    id: "petrobangla",
    org: "Bangladesh Petroleum Exploration & Production Co. Ltd. (BAPEX / Petrobangla)",
    category: "SAE",
    badge: "Sub-Assistant Engineer (SAE)",
    totalPosts: "150",
    departments:
      "Electrical (42), Mechanical (38), Civil (32), Electronics/CSE/Others (38)",
    deadline: "Dec 2026",
    saeOpen: true,
  },
  {
    id: "apscl",
    org: "Ashuganj Power Station Company Ltd. (APSCL)",
    category: "SAE",
    badge: "Sub-Assistant Engineer (SAE)",
    totalPosts: "22",
    departments: "Electrical (10), Mechanical (8), Instrumentation/Electronics (4)",
    deadline: "Dec 2026",
    saeOpen: true,
  },
  {
    id: "nwpgcl",
    org: "North-West Power Generation Co. Ltd. (NWPGCL)",
    category: "SAE",
    badge: "Sub-Assistant Engineer (SAE)",
    totalPosts: "6",
    departments: "Electrical (3), Mechanical (2), Electronics/Control (1)",
    deadline: "Dec 2026",
    saeOpen: true,
  },
  {
    id: "power-grid",
    org: "Power Grid & Distribution / Autonomous Engineering Entities",
    category: "AE",
    badge: "Assistant Engineer / Asst. Manager",
    totalPosts: "282",
    departments: "Electrical, Mechanical, Civil, Electronics & Allied Engineering",
    deadline: "Dec 2026",
    saeOpen: false,
  },
  {
    id: "polytechnic",
    org: "Technical & Polytechnic Institutions",
    category: "LEC",
    badge: "Lecturer (Tech / Non-Tech)",
    totalPosts: "3",
    departments: "Electrical, Electronics & Related Diploma Disciplines",
    deadline: "Dec 2026",
    saeOpen: false,
  },
];

export const mockSaeLandingDataBn: SaeLandingPageDataDto = {
  batchStartAt: BATCH_START_AT,
  departments: [
    {
      value: "Electrical",
      label: "Electrical",
      batchLabel:
        "Maktech SAE (Electrical & Electronics) ৮-মডিউল কমপ্লিট ব্যাচ — ৪৮ ক্লাস",
    },
    {
      value: "Electronics",
      label: "Electronics",
      batchLabel:
        "Maktech SAE (Electronics & Electrical) ৮-মডিউল কমপ্লিট ব্যাচ — ৪৮ ক্লাস",
    },
  ],
  urgencyBar: {
    badge: "১৮ ডিসেম্বর ওরিয়েন্টেশন ও ক্লাস শুরু!",
    countdownLabel: "সময় বাকি:",
    seeCircularsLabel: "চলমান সব সার্কুলার দেখুন",
    confirmSeatLabel: "আসন নিশ্চিত করুন",
  },
  header: {
    brandPrefix: "Maktech",
    brandHighlight: "Institute",
    tagline: "Sub-Assistant Engineer (SAE) Career Hub",
    navLinks: [
      { label: "চলমান সার্কুলার বোর্ড", href: "#running-circulars" },
      { label: "কেন পিছিয়ে পড়েন?", href: "#pain-points" },
      { label: "৩-ধাপের সিস্টেম", href: "#system" },
      { label: "SAE সিলেবাস ও ফি", href: "#curriculum" },
      { label: "সাধারণ প্রশ্ন", href: "#faq" },
    ],
    demoLabel: "ফ্রি ডেমো ক্লাস",
    admissionLabel: "SAE ভর্তি ফর্ম",
  },
  hero: {
    statusBadge: "Admission Open Now",
    statusText: [
      { text: "শুধুমাত্র " },
      { text: "Sub-Assistant Engineer (SAE)", tone: "strong" },
      { text: " ব্যাচে ভর্তি চলছে" },
    ],
    titleBefore: "সামনেই বড় সরকারি ইঞ্জিনিয়ারিং নিয়োগ—",
    titleHighlight: "Maktech Institute",
    titleAfter: "-এ Sub-Assistant Engineer প্রস্তুতি হোক শতভাগ গোছানো।",
    description: [
      { text: "আমরা বর্তমানে শুধুমাত্র " },
      { text: "Sub-Assistant Engineer (উপ-সহকারী প্রকৌশলী)", tone: "strong" },
      { text: " পদের জন্য স্পেশাল ব্যাচে ভর্তি নিচ্ছি—বিশেষত " },
      { text: "Electrical এবং Electronics", tone: "accent" },
      {
        text: " ডিপার্টমেন্টের জন্য। শুধু একটি সার্কুলার নয়—৮টি কোর মডিউল ও ৪৮টি লাইভ ক্লাসে Petrobangla, Power Sector, PSC ও স্বায়ত্তশাসিত প্রতিষ্ঠানসহ সকল ডিপ্লোমা সরকারি চাকরির লিখিত ও ভাইভা পরীক্ষার (",
      },
      { text: "BUET, PSC ও DPI প্যাটার্ন অনুযায়ী", tone: "accent" },
      { text: ") পূর্ণাঙ্গ ও ওয়াইড প্রস্তুতি নিন।" },
    ],
    countdown: {
      title: "আগামী ১৮ ডিসেম্বর, ২০২৬ থেকে নতুন ব্যাচের ক্লাস শুরু!",
      chip: "সীমিত আসন",
      dayLabel: "দিন (Days)",
      hourLabel: "ঘণ্টা (Hours)",
      minLabel: "মিনিট (Mins)",
      secLabel: "সেকেন্ড (Secs)",
    },
    primaryCta: "SAE ব্যাচে আসন নিশ্চিত করুন",
    secondaryCta: "ফ্রি ডেমো ক্লাস ও রোডম্যাপ দেখুন",
    trustItems: [
      "Live + Recorded ব্যাকআপ",
      "BUET, PSC ও DPI প্যাটার্ন",
      "ওরিয়েন্টেশন ক্লাস সম্পূর্ণ ফ্রি",
    ],
    patternLabel: "সকল ডিপ্লোমা সরকারি চাকরির কমন ফাউন্ডেশন:",
    patternItems: ["BUET Pattern", "PSC Pattern", "DPI Pattern"],
  },
  finder: {
    eyebrow: "SAE Admission Finder",
    title: "আপনার ডিপার্টমেন্ট বাছাই করুন",
    badge: "SAE Batch Open",
    trackLabel: "Active Admission Track",
    trackName: "Sub-Assistant Engineer (SAE)",
    trackBadge: "ভর্তি চলছে",
    departmentLabel: "আপনার ইঞ্জিনিয়ারিং ডিপার্টমেন্ট সিলেক্ট করুন",
    recommendedLabel: "রেকমেন্ডেড ব্যাচ:",
    cta: "SAE ব্যাচের সিলেবাস ও ভর্তি ডিটেইলস নিন",
    syllabusPdfHref: "/sae/MAKTECH_SAE_Topic_Based_Short_Suggestion.pdf",
    syllabusPdfFileName: "MAKTECH_SAE_Topic_Based_Short_Suggestion.pdf",
    leadModal: {
      title: "সিলেবাস ডাউনলোড করুন",
      description:
        "PDF পাওয়ার আগে আপনার নাম ও মোবাইল নম্বর দিন — অ্যাডমিশন টিম প্রয়োজনে যোগাযোগ করতে পারবে।",
      nameLabel: "পূর্ণ নাম",
      namePlaceholder: "আপনার নাম লিখুন",
      phoneLabel: "মোবাইল / WhatsApp নম্বর",
      phonePlaceholder: "01XXXXXXXXX",
      submitLabel: "তথ্য জমা দিয়ে ডাউনলোড করুন",
      closeLabel: "বন্ধ করুন",
      nameRequired: "নাম আবশ্যক।",
      phoneRequired: "মোবাইল নম্বর আবশ্যক।",
      phoneInvalid: "মোবাইল নম্বর ঠিক ১১ ডিজিট হতে হবে (01XXXXXXXXX)।",
      submitError: "জমা দেওয়া যায়নি। আবার চেষ্টা করুন।",
    },
    footnote: [
      { text: "অন্যান্য পদের সার্কুলার তথ্য দেখতে নিচের " },
      { text: "চলমান সার্কুলার বোর্ড", tone: "link", href: "#running-circulars" },
      { text: " দেখুন।" },
    ],
  },
  board: {
    eyebrow: "Running Govt. Engineering Circulars (Nov – Dec 2026)",
    title: "চলমান সরকারি ইঞ্জিনিয়ারিং নিয়োগ সার্কুলার বোর্ড",
    description: [
      {
        text: "সবগুলো চলমান সরকারি প্রতিষ্ঠানের পদ ও ডিপার্টমেন্টভিত্তিক ভ্যাকেন্সি তালিকা এখানে দেওয়া হলো। বর্তমানে ",
      },
      { text: "Maktech Institute", tone: "strong" },
      { text: "-এ শুধুমাত্র " },
      { text: "Sub-Assistant Engineer (Electrical & Electronics)", tone: "accent" },
      { text: " ব্যাচে ভর্তি চলছে।" },
    ],
    tabs: [
      { key: "ALL", label: "সব সার্কুলার", count: 463 },
      { key: "SAE", label: "Sub-Assistant Eng.", count: 178 },
      { key: "AE", label: "AE / Asst. Manager", count: 282 },
      { key: "LEC", label: "Lecturer", count: 3 },
    ],
    postsLabel: "Posts:",
    openLabel: "Maktech SAE ব্যাচে ভর্তি চলছে",
    openCta: "SAE ব্যাচে ভর্তি হন",
    infoLabel: "সার্ভে/তথ্য সার্কুলার (বর্তমানে শুধুমাত্র SAE ভর্তি চলছে)",
    infoCta: "ডেমো ক্লাস নিন",
    circulars: CIRCULARS,
  },
  painPoints: {
    eyebrow: "বাস্তব চিত্র ও আপনার ভেতরের দ্বিধা",
    title:
      "ভালো রেজাল্ট ও বেসিক থাকার পরও কেন অনেক ডিপ্লোমা ইঞ্জিনিয়ারিং প্রার্থী পরীক্ষার হলে পিছিয়ে পড়েন?",
    subtitle:
      "সার্কুলার বের হওয়ার পর হাতে সময় থাকে খুবই কম। এই সময়ে নিচের ৪টি ভুল সবচেয়ে বেশি ক্ষতি করে:",
    items: [
      {
        number: "০১",
        title: "একসাথে একাধিক সার্কুলার দেখে দিশেহারা হওয়া",
        description:
          "Petrobangla-এর ১৫০ পদ, APSCL-এর ২২ পদ, BFRI ও TCB—সবগুলোর জন্য আলাদা করে পড়তে গিয়ে কোন টপিক বেশি গুরুত্বপূর্ণ তা নির্ধারণ করতে না পারা।",
      },
      {
        number: "০২",
        title: "শুরুতেই বিগত পরীক্ষার প্রশ্ন সমাধান করা",
        description:
          "কোন টপিক ভালোভাবে শেষ না করে বা না বুঝে সরাসরি বিভিন্ন পরীক্ষার প্রশ্নপত্র সমাধানের চর্চা করা উচিত নয়। যখন একটি অধ্যায় ভালোভাবে শেষ হবে একমাত্র তখনই উচিত হবে, ঐ অধ্যায়ের বিগত সালে কী ধরনের প্রশ্ন আছে সেটা দেখে নেওয়া।",
      },
      {
        number: "০৩",
        title: "নন-টেকনিক্যাল অংশে অবহেলা",
        description:
          "ইঞ্জিনিয়ারিং প্রার্থীরা শুধু ডিপার্টমেন্টাল পড়া নিয়ে ব্যস্ত থাকেন, অথচ বাংলা, ইংরেজি, সাধারণ জ্ঞান ও অ্যাপটিটিউডই প্রিলি ও লিখিত পরীক্ষায় পার্থক্য গড়ে দেয়।",
      },
      {
        number: "০৪",
        title: "নিয়মিত পরীক্ষা ও ফিডব্যাকের অভাব",
        description:
          "বাসায় একা পড়লে ধারাবাহিকতা থাকে না। নেগেটিভ মার্কিং কমানো এবং টাইম ম্যানেজমেন্ট শেখার জন্য স্ট্যান্ডার্ড মডেল টেস্ট অপরিহার্য।",
      },
    ],
    calloutEyebrow: "Maktech Institute-এর অঙ্গীকার",
    calloutTitle:
      "আপনার মেধা বা পরিশ্রমের ঘাটতি নেই—প্রয়োজন শুধু একটি রুটিনমাফিক গাইডেড সিস্টেম।",
    calloutCta: "কীভাবে প্রস্তুতি নেবেন জানুন",
  },
  system: {
    eyebrow: "Maktech Focused Selection System",
    title: "কম সময়ে সর্বোচ্চ প্রস্তুতির ৩-ধাপের কার্যকরী ফ্রেমওয়ার্ক",
    subtitle:
      "আমাদের পুরো SAE কোর্স কারিকুলাম এমনভাবে সাজানো যাতে চাকরিরত বা ফ্রেশ গ্র্যাজুয়েট—সবাই চাপ ছাড়াই সিলেবাস শেষ করতে পারেন।",
    steps: [
      {
        number: "01",
        title: "Circular-Mapped Study Plan",
        description:
          "BUET, PSC ও DPI-এর বিগত প্রশ্ন বিশ্লেষণ করে সকল সরকারি ও পাওয়ার সেক্টর পরীক্ষার হাই-ইল্ড টপিকগুলো আগে কভার করা হয়—যাতে একটি প্রস্তুতিতেই সব সার্কুলারের জন্য আপনি প্রস্তুত থাকেন।",
        points: [
          "সাপ্তাহিক মাইক্রো-টার্গেট রুটিন",
          "BUET, PSC ও DPI প্যাটার্ন ভিত্তিক প্রস্তুতি",
        ],
      },
      {
        number: "02",
        title: "Tech + Non-Tech Balanced Mastery",
        description:
          "ডিপার্টমেন্টাল কোর ফান্ডামেন্টাল ও ম্যাথ সলভিংয়ের পাশাপাশি বাংলা, ইংরেজি, সাধারণ জ্ঞান ও অ্যানালিটিক্যাল অংশের সমান্তরাল ক্লাস।",
        points: [
          "কনসেপ্ট + শর্টকাট প্রবলেম সলভিং",
          "গোছানো লেকচার শিট ও ফর্মুলা বুক",
        ],
        badge: "Core Strength",
      },
      {
        number: "03",
        title: "Exam, Review & Recovery Loop",
        description:
          "প্রতিটি টপিক শেষে স্ট্যান্ডার্ড MCQ ও Written মডেল টেস্ট, সলভ ক্লাস এবং কোনো ক্লাস মিস হলে রেকর্ডেড ব্যাকআপ ও ডাউট সাপোর্ট।",
        points: [
          "নেগেটিভ মার্কিং কন্ট্রোল প্র্যাকটিস",
          "সরাসরি মেন্টর Q&A সাপোর্ট",
        ],
      },
    ],
  },
  curriculum: {
    eyebrow: "Sub-Assistant Engineer (Electrical & Electronics) • Admission Open",
    title: "SAE (Electrical & Electronics) স্পেশাল ব্যাচ ও ৮-মডিউল সিলেবাস",
    tabs: [
      { key: "electrical", label: "SAE — Electrical (48 Classes)" },
      { key: "electronics", label: "SAE — Electronics (48 Classes)" },
    ],
    departments: {
      electrical: {
        title: "Sub-Assistant Engineer (Electrical) — ৮-মডিউল কমপ্লিট রোডম্যাপ",
        subtitle:
          "মোট ৪৮টি লাইভ ক্লাস (৯৬ ঘণ্টা) • BUET, PSC ও DPI প্যাটার্ন ভিত্তিক",
        modules: [
          "M1: DC Circuits, Network Theorems & Magnetic Circuits (৬ ক্লাস)",
          "M2: AC Fundamentals, Resonance & 3-Phase Polyphase Systems (৬ ক্লাস)",
          "M3: DC Generators & DC Motors Characteristics/Testing (৪ ক্লাস)",
          "M4: Transformers, Induction Motors & Synchronous Machines (৬ ক্লাস)",
          "M5: Power Transmission, Distribution & Underground Cables (৬ ক্লাস)",
          "M6: Switchgear, Circuit Breakers, Relays & Power System Protection (৬ ক্লাস)",
          "M7: Power Generation, Load Forecasting & Electrical Measurements (৬ ক্লাস)",
          "M8: Basic Electronics, Control, Non-Tech (Bangla/English/GK) & Viva Prep (৮ ক্লাস)",
        ],
        highlights: [
          "প্রতিটি ক্লাসের রেকর্ডেড ভিডিও ও PDF শিট",
          "সাপ্তাহিক MCQ ও Written মডেল টেস্ট",
          "চাকরিজীবীদের জন্য শুক্রবার স্পেশাল ব্যাচ সাপোর্ট",
        ],
      },
      electronics: {
        title: "Sub-Assistant Engineer (Electronics) — ৮-মডিউল কমপ্লিট রোডম্যাপ",
        subtitle:
          "মোট ৪৮টি লাইভ ক্লাস (৯৬ ঘণ্টা) • BUET, PSC ও DPI প্যাটার্ন ভিত্তিক",
        modules: [
          "M1: Semiconductor Physics, Diodes, Rectifiers & Clippers/Clampers (৬ ক্লাস)",
          "M2: BJT, FET/MOSFET Biasing, Amplifiers & Frequency Response (৬ ক্লাস)",
          "M3: Operational Amplifiers (Op-Amp), Oscillators & Power Electronics (৪ ক্লাস)",
          "M4: Boolean Algebra, Logic Gates, Combinational & Sequential Circuits (৬ ক্লাস)",
          "M5: Microprocessor (8085/8086), Microcontroller & Digital Signal Processing (৬ ক্লাস)",
          "M6: Analog & Digital Communication (AM, FM, PCM, Modulation/Demodulation) (৬ ক্লাস)",
          "M7: Electronic Measurements, Sensors, Transducers & Industrial Automation (৬ ক্লাস)",
          "M8: Basic Electrical/Circuits, Non-Tech (Bangla/English/GK) & Viva Prep (৮ ক্লাস)",
        ],
        highlights: [
          "প্রতিটি ক্লাসের রেকর্ডেড ভিডিও ও PDF শিট",
          "সাপ্তাহিক MCQ ও Written মডেল টেস্ট",
          "চাকরিজীবীদের জন্য শুক্রবার স্পেশাল ব্যাচ সাপোর্ট",
        ],
      },
    },
    enrollBadge: "SAE Batch Enrollment",
    enrollTitle: "ব্যাচে যুক্ত হতে চান?",
    enrollDescription:
      "ভর্তির আগে ফ্রি ওরিয়েন্টেশন ও ডেমো ক্লাস করে যাচাই করার সুযোগ রয়েছে।",
    primaryCta: "এখনই আসন নিশ্চিত করুন",
    secondaryCta: "ফ্রি ডেমো ক্লাস বুক করুন",
  },
  mentors: {
    eyebrow: "Maktech Faculty & Student Experience",
    title: "অভিজ্ঞ ইঞ্জিনিয়ারিং মেন্টরদের সরাসরি তত্ত্বাবধানে প্রস্তুতি",
    subtitle:
      "প্রতিটি ডিপার্টমেন্টের কোর সাবজেক্ট ও নন-টেক মডিউল পরিচালিত হয় বিষয়ভিত্তিক অভিজ্ঞ মেন্টর প্যানেলের মাধ্যমে।",
    mentors: [
      {
        code: "EEE",
        title: "সিনিয়র ফ্যাকাল্টি (Circuits & Machines)",
        role: "DC/AC Network & Machines Specialist",
        description:
          "সার্কিট অ্যানালাইসিস, পলিফেজ সিস্টেম এবং ডিসি ও এসি মেশিনের জটিল গাণিতিক সমস্যা সহজভাবে সমাধানের কৌশল শেখান।",
      },
      {
        code: "PWR",
        title: "সিনিয়র ফ্যাকাল্টি (Power & Protection)",
        role: "T&D, Switchgear & Generation Expert",
        description:
          "ট্রান্সমিশন-ডিস্ট্রিবিউশন, ফল্ট অ্যানালাইসিস, সার্কিট ব্রেকার ও পাওয়ার প্ল্যান্ট ইকোনমিক্সের হাই-ইল্ড প্রশ্নব্যাংক পরিচালনা করেন।",
      },
      {
        code: "ELC",
        title: "সিনিয়র ফ্যাকাল্টি (Electronics & Comm.)",
        role: "Analog, Digital Logic & Comm. Lead",
        description:
          "BJT/MOSFET, Op-Amp, Digital Logic এবং মডুলেশন-মাল্টিপ্লেক্সিং অংশে দ্রুত নম্বর তোলার পরীক্ষিত টেকনিক শেখান।",
      },
    ],
    testimonials: [
      {
        badge: "Maktech Alumni Feedback",
        quote:
          "আগে এতগুলো সার্কুলার দেখে কী পড়ব বুঝতাম না। Maktech Institute-এর সাপ্তাহিক রুটিন আর নিয়মিত মডেল টেস্ট দেওয়ার কারণে আমার টেকনিক্যাল ম্যাথের ভয় অনেকটাই কেটে গেছে।",
        author: "তানভীর আহমেদ",
        authorRole: "Diploma in Mechanical Engineering",
      },
      {
        badge: "Maktech Alumni Feedback",
        quote:
          "চাকরির পাশাপাশি লাইভ ক্লাস মিস হলেও রেকর্ডেড ভিডিও আর গুছানো PDF শিট থাকায় একদিনের পড়াও জমেনি। Sub-Assistant Engineer ট্র্যাকটা খুবই কার্যকর।",
        author: "ফারহানা ইসলাম",
        authorRole: "Diploma in Electrical Engineering",
      },
    ],
  },
  faq: {
    guaranteeTitle: "Maktech Institute-এ ভর্তি হওয়ার আগে যাচাই করার ১০০% সুযোগ",
    guaranteeDescription: [
      { text: "আপনি সরাসরি ভর্তি হওয়ার আগে আমাদের " },
      { text: "ফ্রি ওরিয়েন্টেশন ও ডেমো ক্লাসে", tone: "strong" },
      {
        text: " অংশ নিয়ে ক্লাসের মান, লেকচার শিট ও মেন্টরদের পড়ানোর ধরন যাচাই করতে পারবেন। সন্তুষ্ট হলেই কেবল মূল SAE ব্যাচে এনরোল করবেন।",
      },
    ],
    title: "SAE ভর্তি সংক্রান্ত সাধারণ প্রশ্নোত্তর (FAQ)",
    subtitle: "সিদ্ধান্ত নেওয়ার আগে আপনার মনের প্রশ্নগুলোর উত্তর জেনে নিন",
    items: [
      {
        question: "১. বর্তমানে কোন কোন পদ ও ডিপার্টমেন্টের জন্য ভর্তি চলছে?",
        answer: [
          { text: "বর্তমানে Maktech Institute-এ শুধুমাত্র " },
          { text: "Sub-Assistant Engineer (উপ-সহকারী প্রকৌশলী)", tone: "strong" },
          { text: " পদের জন্য " },
          { text: "Electrical", tone: "strong" },
          { text: " এবং " },
          { text: "Electronics", tone: "strong" },
          {
            text: " ডিপার্টমেন্টের স্পেশাল ব্যাচে ভর্তি চলছে। অন্যান্য পদের চলমান সার্কুলার তথ্য আমাদের সার্কুলার বোর্ডে নিয়মিত আপডেট রাখা হয়।",
          },
        ],
      },
      {
        question: "২. ক্লাসের সময়সূচি ও মোট ক্লাস সংখ্যা কত?",
        answer: [
          {
            text: "আমাদের ৩ মাসের (১২ সপ্তাহ) SAE প্রোগ্রামে সপ্তাহে ৪ দিন সন্ধ্যা ৭:০০ থেকে রাত ৯:০০ পর্যন্ত মোট ৪৮টি লাইভ ক্লাস (৯৬ ঘণ্টা) অনুষ্ঠিত হয়। প্রতিটি ক্লাসের রেকর্ডেড ভিডিও ও PDF লেকচার শিট পোর্টালে সংরক্ষিত থাকে।",
          },
        ],
      },
      {
        question:
          "৩. Petrobangla, APSCL, BFRI ও TCB-এর জন্য কি আলাদাভাবে প্রস্তুতি নিতে হবে?",
        answer: [
          { text: "না, মূল টেকনিক্যাল ও নন-টেকনিক্যাল বেস একই। " },
          { text: "BUET, PSC ও DPI ভিত্তিক প্রস্তুতি", tone: "strong" },
          {
            text: " অনুযায়ী আমাদের ৮টি কোর মডিউল ও নিয়মিত মডেল টেস্ট এমনভাবে সাজানো যাতে একটি কমপ্লিট প্রস্তুতিতেই Petrobangla, Power Sector, PSC-সহ সকল ডিপ্লোমা সরকারি চাকরির সার্কুলার কভার হয়।",
          },
        ],
      },
      {
        question: "৪. ভর্তি প্রক্রিয়া ও পেমেন্ট কীভাবে সম্পন্ন করব?",
        answer: [
          {
            text: "নিচের ফর্মটি পূরণ করলে Maktech Institute-এর অ্যাডমিশন কাউন্সেলর আপনার সাথে যোগাযোগ করে ব্যাচ রুটিন ও পেমেন্ট ডিটেইলস (bKash / Nagad / Bank) পাঠিয়ে দেবেন। এছাড়া আপনি চাইলে আগে ফ্রি ডেমো ক্লাসের লিংকও নিতে পারেন।",
          },
        ],
      },
      {
        question: "৫. চাকরিজীবীদের জন্য বিশেষ সুবিধা আছে কি?",
        answer: [{ text: "স্পেশাল ফ্রাইডে ব্যাচ ও সন্ধ্যাকালীন ক্লাস।" }],
      },
      {
        question: "৬. যাদের বেসিক খুব দুর্বল তারা কি শুরু করতে পারবে?",
        answer: [{ text: "অবশ্যই পারবে। দুর্বলদের জন্য বিশেষ যত্ন নেওয়া হবে।" }],
      },
    ],
  },
  admission: {
    badge: "Sub-Assistant Engineer (SAE) • আসন সংখ্যা সীমিত",
    titleBefore: "সার্কুলারের ডেডলাইন পেরিয়ে যাওয়ার আগেই আজই ",
    titleHighlight: "Maktech Institute",
    titleAfter: "-এ যুক্ত হোন।",
    description:
      "একটি সঠিক সিদ্ধান্ত ও নিয়মিত গোছানো অনুশীলন আপনার উপ-সহকারী প্রকৌশলী ক্যারিয়ারের গতিপথ বদলে দিতে পারে।",
    phoneLabel: "Maktech Admissions / WhatsApp:",
    phone: "+880 1897-669232",
    supportLabel: "সাপোর্ট সময়:",
    supportHours: "সকাল ১০:০০ – রাত ১০:০০",
    formTitle: "SAE অ্যাডমিশন / ফ্রি ডেমো রেজিস্ট্রেশন",
    formSubtitle:
      "নিচের তথ্যগুলো দিন—Maktech Institute টিম দ্রুত আপনার সাথে যোগাযোগ করবে।",
    form: {
      nameLabel: "আপনার পূর্ণ নাম",
      namePlaceholder: "যেমন: মো. রাফিউজ্জামান",
      phoneLabel: "মোবাইল / WhatsApp নম্বর",
      phonePlaceholder: "01XXXXXXXXX",
      trackLabel: "পদের ট্র্যাক (Active)",
      trackValue: "Sub-Assistant Engineer (SAE)",
      departmentLabel: "ডিপার্টমেন্ট",
      goalLabel: "আপনি কী করতে চাচ্ছেন?",
      goals: [
        { value: "Direct Admission", label: "সরাসরি SAE ব্যাচে ভর্তি" },
        { value: "Free Demo Class", label: "ফ্রি ডেমো ক্লাস" },
      ],
      submit: "রেজিস্ট্রেশন সম্পন্ন করুন",
      successTitle: "আপনার রেজিস্ট্রেশন সফলভাবে গৃহীত হয়েছে!",
      successDescription:
        "Maktech Institute-এর অ্যাডমিশন কাউন্সেলর খুব শীঘ্রই আপনার WhatsApp নম্বরে SAE রুটিন ও ব্যাচ ডিটেইলস পাঠিয়ে দেবেন।",
    },
  },
  footer: {
    copyrightBrand: "2026 Maktech Institute",
    copyrightSuffix: ". সর্বস্বত্ব সংরক্ষিত।",
    reference:
      "Active Admission: Sub-Assistant Engineer (SAE) • Circular Reference: APSCL, Petrobangla, NWPGCL, TCB, BFRI & BUET",
  },
  modal: {
    brandLabel: "Maktech Institute",
    modes: {
      admission: {
        badge: "SAE Admission",
        title: "SAE ব্যাচে আপনার আসন নিশ্চিত করুন",
        subtitle:
          "তথ্য দিন—আমাদের মেন্টর টিম আপনাকে সঠিক SAE ব্যাচ গাইডলাইন পাঠাবে।",
      },
      demo: {
        badge: "Free Demo Class",
        title: "ফ্রি ডেমো ক্লাস ও রোডম্যাপ বুক করুন",
        subtitle:
          "আগে ফ্রি ডেমো ক্লাস করে দেখুন—তারপর মূল SAE ব্যাচে সিদ্ধান্ত নিন।",
      },
    },
    form: {
      nameLabel: "আপনার নাম",
      namePlaceholder: "পূর্ণ নাম লিখুন",
      phoneLabel: "WhatsApp / মোবাইল নম্বর",
      phonePlaceholder: "01XXXXXXXXX",
      trackLabel: "পোস্ট ট্র্যাক",
      trackValue: "Sub-Assistant Engineer",
      departmentLabel: "ডিপার্টমেন্ট",
      submit: "কনফার্ম করুন",
      successTitle: "ধন্যবাদ! আপনার অনুরোধ গৃহীত হয়েছে।",
      successDescription:
        "খুব শীঘ্রই Maktech Institute টিম আপনার নম্বরে যোগাযোগ করবে।",
    },
  },
  popup: {
    badge: "১৮ ডিসেম্বর ব্যাচ লঞ্চ অ্যালার্ট",
    titleBefore: "SAE (Electrical & Electronics) নতুন ব্যাচ শুরু হতে আর মাত্র ",
    titleAfter: " দিন বাকি!",
    description: [
      { text: "আগামী " },
      { text: "১৮ ডিসেম্বর, ২০২৬", tone: "strong" },
      {
        text: " থেকে ওরিয়েন্টেশন ও মূল লাইভ ক্লাস শুরু হচ্ছে। আসন পূর্ণ হওয়ার আগেই আজই আপনার সিট অথবা ",
      },
      { text: "ফ্রি ডেমো ক্লাস", tone: "strong" },
      { text: " নিশ্চিত করুন।" },
    ],
    dayLabel: "দিন",
    hourLabel: "ঘণ্টা",
    minLabel: "মিনিট",
    secLabel: "সেকেন্ড",
    points: [
      "BUET, PSC ও DPI প্যাটার্ন ভিত্তিক ৪৮টি লাইভ ক্লাস",
      "চাকরিজীবীদের জন্য স্পেশাল ফ্রাইডে ব্যাচ ও লাইফটাইম রেকর্ড",
      "দুর্বল শিক্ষার্থীদের জন্য শূন্য থেকে বেসিক কেয়ার",
    ],
    primaryCta: "এখনই আসন নিশ্চিত করুন",
    secondaryCta: "ফ্রি ডেমো ক্লাস নিন",
  },
};

export const mockSaeLandingDataEn: SaeLandingPageDataDto = {
  batchStartAt: BATCH_START_AT,
  departments: [
    {
      value: "Electrical",
      label: "Electrical",
      batchLabel:
        "Maktech SAE (Electrical & Electronics) 8-Module Complete Batch — 48 Classes",
    },
    {
      value: "Electronics",
      label: "Electronics",
      batchLabel:
        "Maktech SAE (Electronics & Electrical) 8-Module Complete Batch — 48 Classes",
    },
  ],
  urgencyBar: {
    badge: "Orientation & classes start on 18 December!",
    countdownLabel: "Time left:",
    seeCircularsLabel: "View all running circulars",
    confirmSeatLabel: "Confirm your seat",
  },
  header: {
    brandPrefix: "Maktech",
    brandHighlight: "Institute",
    tagline: "Sub-Assistant Engineer (SAE) Career Hub",
    navLinks: [
      { label: "Running Circular Board", href: "#running-circulars" },
      { label: "Why do candidates fall behind?", href: "#pain-points" },
      { label: "3-Step System", href: "#system" },
      { label: "SAE Syllabus & Fees", href: "#curriculum" },
      { label: "FAQ", href: "#faq" },
    ],
    demoLabel: "Free Demo Class",
    admissionLabel: "SAE Admission Form",
  },
  hero: {
    statusBadge: "Admission Open Now",
    statusText: [
      { text: "Admission is open " },
      { text: "only", tone: "strong" },
      { text: " for the " },
      { text: "Sub-Assistant Engineer (SAE)", tone: "strong" },
      { text: " batch" },
    ],
    titleBefore: "Big government engineering recruitment is coming—make your Sub-Assistant Engineer preparation fully organized at ",
    titleHighlight: "Maktech Institute",
    titleAfter: ".",
    description: [
      { text: "We are currently admitting students " },
      { text: "only", tone: "strong" },
      { text: " into a special batch for the " },
      { text: "Sub-Assistant Engineer", tone: "strong" },
      { text: " post—especially for the " },
      { text: "Electrical and Electronics", tone: "accent" },
      {
        text: " departments. It is not just one circular—through 8 core modules and 48 live classes, get complete and wide preparation for the written and viva exams of all diploma government jobs, including Petrobangla, the Power Sector, PSC and autonomous organizations (",
      },
      { text: "following BUET, PSC and DPI patterns", tone: "accent" },
      { text: ")." },
    ],
    countdown: {
      title: "Classes of the new batch start from 18 December, 2026!",
      chip: "Limited seats",
      dayLabel: "Days",
      hourLabel: "Hours",
      minLabel: "Mins",
      secLabel: "Secs",
    },
    primaryCta: "Confirm your seat in the SAE batch",
    secondaryCta: "See the free demo class & roadmap",
    trustItems: [
      "Live + Recorded backup",
      "BUET, PSC & DPI patterns",
      "Orientation class completely free",
    ],
    patternLabel: "Common foundation for all diploma government jobs:",
    patternItems: ["BUET Pattern", "PSC Pattern", "DPI Pattern"],
  },
  finder: {
    eyebrow: "SAE Admission Finder",
    title: "Choose your department",
    badge: "SAE Batch Open",
    trackLabel: "Active Admission Track",
    trackName: "Sub-Assistant Engineer (SAE)",
    trackBadge: "Admission open",
    departmentLabel: "Select your engineering department",
    recommendedLabel: "Recommended batch:",
    cta: "Get SAE batch syllabus & admission details",
    syllabusPdfHref: "/sae/MAKTECH_SAE_Topic_Based_Short_Suggestion.pdf",
    syllabusPdfFileName: "MAKTECH_SAE_Topic_Based_Short_Suggestion.pdf",
    leadModal: {
      title: "Download the syllabus",
      description:
        "Share your name and mobile number first — our admission team can follow up if needed. Then your PDF download starts.",
      nameLabel: "Full name",
      namePlaceholder: "Enter your full name",
      phoneLabel: "Mobile / WhatsApp number",
      phonePlaceholder: "01XXXXXXXXX",
      submitLabel: "Submit & download",
      closeLabel: "Close",
      nameRequired: "Name is required.",
      phoneRequired: "Phone number is required.",
      phoneInvalid: "Mobile number must be exactly 11 digits (01XXXXXXXXX).",
      submitError: "Could not submit. Please try again.",
    },
    footnote: [
      { text: "To see circular information for other posts, check the " },
      { text: "Running Circular Board", tone: "link", href: "#running-circulars" },
      { text: " below." },
    ],
  },
  board: {
    eyebrow: "Running Govt. Engineering Circulars (Nov – Dec 2026)",
    title: "Running Government Engineering Recruitment Circular Board",
    description: [
      {
        text: "Here is the post and department-wise vacancy list of all running government organizations. Currently, admission at ",
      },
      { text: "Maktech Institute", tone: "strong" },
      { text: " is open " },
      { text: "only", tone: "strong" },
      { text: " for the " },
      { text: "Sub-Assistant Engineer (Electrical & Electronics)", tone: "accent" },
      { text: " batch." },
    ],
    tabs: [
      { key: "ALL", label: "All Circulars", count: 463 },
      { key: "SAE", label: "Sub-Assistant Eng.", count: 178 },
      { key: "AE", label: "AE / Asst. Manager", count: 282 },
      { key: "LEC", label: "Lecturer", count: 3 },
    ],
    postsLabel: "Posts:",
    openLabel: "Admission is open in the Maktech SAE batch",
    openCta: "Join the SAE batch",
    infoLabel: "Survey / information circular (currently only SAE admission is open)",
    infoCta: "Take a demo class",
    circulars: CIRCULARS,
  },
  painPoints: {
    eyebrow: "The real picture and your inner doubts",
    title:
      "Despite good results and basics, why do many diploma engineering candidates fall behind in the exam hall?",
    subtitle:
      "After a circular is published, very little time is left. In this time, the following 4 mistakes cause the most damage:",
    items: [
      {
        number: "01",
        title: "Getting overwhelmed by multiple circulars at once",
        description:
          "150 posts at Petrobangla, 22 at APSCL, BFRI and TCB—studying for each of them separately and being unable to decide which topics matter most.",
      },
      {
        number: "02",
        title: "Solving past exam questions too early",
        description:
          "You should not practice solving question papers of various exams without finishing or understanding a topic properly. Only when a chapter is well completed is it right to look at what kind of questions it had in past years.",
      },
      {
        number: "03",
        title: "Neglecting the non-technical part",
        description:
          "Engineering candidates stay busy only with departmental study, yet Bangla, English, General Knowledge and aptitude are what make the difference in the preliminary and written exams.",
      },
      {
        number: "04",
        title: "Lack of regular exams and feedback",
        description:
          "Studying alone at home breaks consistency. Standard model tests are essential to reduce negative marking and to learn time management.",
      },
    ],
    calloutEyebrow: "Maktech Institute's commitment",
    calloutTitle:
      "You don't lack talent or effort—you only need a routine-based guided system.",
    calloutCta: "Learn how to prepare",
  },
  system: {
    eyebrow: "Maktech Focused Selection System",
    title: "A 3-step effective framework for maximum preparation in minimum time",
    subtitle:
      "Our entire SAE course curriculum is arranged so that working professionals and fresh graduates alike can finish the syllabus without pressure.",
    steps: [
      {
        number: "01",
        title: "Circular-Mapped Study Plan",
        description:
          "By analyzing past questions of BUET, PSC and DPI, the high-yield topics for all government and power sector exams are covered first—so one preparation keeps you ready for every circular.",
        points: [
          "Weekly micro-target routine",
          "Preparation based on BUET, PSC & DPI patterns",
        ],
      },
      {
        number: "02",
        title: "Tech + Non-Tech Balanced Mastery",
        description:
          "Alongside departmental core fundamentals and math solving, parallel classes on Bangla, English, General Knowledge and analytical sections.",
        points: [
          "Concept + shortcut problem solving",
          "Organized lecture sheets and formula book",
        ],
        badge: "Core Strength",
      },
      {
        number: "03",
        title: "Exam, Review & Recovery Loop",
        description:
          "Standard MCQ and Written model tests after every topic, solve classes, and recorded backup and doubt support if you miss any class.",
        points: [
          "Negative marking control practice",
          "Direct mentor Q&A support",
        ],
      },
    ],
  },
  curriculum: {
    eyebrow: "Sub-Assistant Engineer (Electrical & Electronics) • Admission Open",
    title: "SAE (Electrical & Electronics) Special Batch & 8-Module Syllabus",
    tabs: [
      { key: "electrical", label: "SAE — Electrical (48 Classes)" },
      { key: "electronics", label: "SAE — Electronics (48 Classes)" },
    ],
    departments: {
      electrical: {
        title: "Sub-Assistant Engineer (Electrical) — 8-Module Complete Roadmap",
        subtitle:
          "48 live classes in total (96 hours) • Based on BUET, PSC and DPI patterns",
        modules: [
          "M1: DC Circuits, Network Theorems & Magnetic Circuits (6 Classes)",
          "M2: AC Fundamentals, Resonance & 3-Phase Polyphase Systems (6 Classes)",
          "M3: DC Generators & DC Motors Characteristics/Testing (4 Classes)",
          "M4: Transformers, Induction Motors & Synchronous Machines (6 Classes)",
          "M5: Power Transmission, Distribution & Underground Cables (6 Classes)",
          "M6: Switchgear, Circuit Breakers, Relays & Power System Protection (6 Classes)",
          "M7: Power Generation, Load Forecasting & Electrical Measurements (6 Classes)",
          "M8: Basic Electronics, Control, Non-Tech (Bangla/English/GK) & Viva Prep (8 Classes)",
        ],
        highlights: [
          "Recorded video and PDF sheet of every class",
          "Weekly MCQ and Written model tests",
          "Friday special batch support for working professionals",
        ],
      },
      electronics: {
        title: "Sub-Assistant Engineer (Electronics) — 8-Module Complete Roadmap",
        subtitle:
          "48 live classes in total (96 hours) • Based on BUET, PSC and DPI patterns",
        modules: [
          "M1: Semiconductor Physics, Diodes, Rectifiers & Clippers/Clampers (6 Classes)",
          "M2: BJT, FET/MOSFET Biasing, Amplifiers & Frequency Response (6 Classes)",
          "M3: Operational Amplifiers (Op-Amp), Oscillators & Power Electronics (4 Classes)",
          "M4: Boolean Algebra, Logic Gates, Combinational & Sequential Circuits (6 Classes)",
          "M5: Microprocessor (8085/8086), Microcontroller & Digital Signal Processing (6 Classes)",
          "M6: Analog & Digital Communication (AM, FM, PCM, Modulation/Demodulation) (6 Classes)",
          "M7: Electronic Measurements, Sensors, Transducers & Industrial Automation (6 Classes)",
          "M8: Basic Electrical/Circuits, Non-Tech (Bangla/English/GK) & Viva Prep (8 Classes)",
        ],
        highlights: [
          "Recorded video and PDF sheet of every class",
          "Weekly MCQ and Written model tests",
          "Friday special batch support for working professionals",
        ],
      },
    },
    enrollBadge: "SAE Batch Enrollment",
    enrollTitle: "Want to join the batch?",
    enrollDescription:
      "Before admission, you can verify us through a free orientation and demo class.",
    primaryCta: "Confirm your seat now",
    secondaryCta: "Book a free demo class",
  },
  mentors: {
    eyebrow: "Maktech Faculty & Student Experience",
    title: "Preparation under the direct supervision of experienced engineering mentors",
    subtitle:
      "The core subjects and non-tech modules of every department are run by an experienced, subject-wise mentor panel.",
    mentors: [
      {
        code: "EEE",
        title: "Senior Faculty (Circuits & Machines)",
        role: "DC/AC Network & Machines Specialist",
        description:
          "Teaches simple ways to solve complex mathematical problems of circuit analysis, polyphase systems, and DC and AC machines.",
      },
      {
        code: "PWR",
        title: "Senior Faculty (Power & Protection)",
        role: "T&D, Switchgear & Generation Expert",
        description:
          "Runs the high-yield question bank on transmission-distribution, fault analysis, circuit breakers and power plant economics.",
      },
      {
        code: "ELC",
        title: "Senior Faculty (Electronics & Comm.)",
        role: "Analog, Digital Logic & Comm. Lead",
        description:
          "Teaches proven techniques to score quickly in BJT/MOSFET, Op-Amp, Digital Logic and modulation-multiplexing.",
      },
    ],
    testimonials: [
      {
        badge: "Maktech Alumni Feedback",
        quote:
          "Earlier, seeing so many circulars, I didn't know what to study. Thanks to Maktech Institute's weekly routine and regular model tests, my fear of technical math has largely gone.",
        author: "Tanvir Ahmed",
        authorRole: "Diploma in Mechanical Engineering",
      },
      {
        badge: "Maktech Alumni Feedback",
        quote:
          "Even when I miss a live class because of my job, the recorded videos and organized PDF sheets mean not even a day's study piles up. The Sub-Assistant Engineer track is very effective.",
        author: "Farhana Islam",
        authorRole: "Diploma in Electrical Engineering",
      },
    ],
  },
  faq: {
    guaranteeTitle: "A 100% chance to verify before enrolling at Maktech Institute",
    guaranteeDescription: [
      { text: "Before enrolling directly, you can join our " },
      { text: "free orientation and demo class", tone: "strong" },
      {
        text: " to check the class quality, lecture sheets and the teaching style of the mentors. Enroll in the main SAE batch only if you are satisfied.",
      },
    ],
    title: "Frequently Asked Questions (FAQ) about SAE Admission",
    subtitle: "Get answers to the questions on your mind before making a decision",
    items: [
      {
        question: "1. Which posts and departments is admission currently open for?",
        answer: [
          { text: "Currently at Maktech Institute, admission is open " },
          { text: "only", tone: "strong" },
          { text: " in the special batch for the " },
          { text: "Sub-Assistant Engineer", tone: "strong" },
          { text: " post, for the " },
          { text: "Electrical", tone: "strong" },
          { text: " and " },
          { text: "Electronics", tone: "strong" },
          {
            text: " departments. Running circular information for other posts is regularly updated on our circular board.",
          },
        ],
      },
      {
        question: "2. What is the class schedule and the total number of classes?",
        answer: [
          {
            text: "Our 3-month (12-week) SAE program holds a total of 48 live classes (96 hours), 4 days a week from 7:00 PM to 9:00 PM. The recorded video and PDF lecture sheet of every class are kept on the portal.",
          },
        ],
      },
      {
        question:
          "3. Do I need to prepare separately for Petrobangla, APSCL, BFRI and TCB?",
        answer: [
          { text: "No, the core technical and non-technical base is the same. Following " },
          { text: "BUET, PSC and DPI based preparation", tone: "strong" },
          {
            text: ", our 8 core modules and regular model tests are arranged so that one complete preparation covers the circulars of Petrobangla, the Power Sector, PSC and all diploma government jobs.",
          },
        ],
      },
      {
        question: "4. How do I complete the admission process and payment?",
        answer: [
          {
            text: "Once you fill in the form below, Maktech Institute's admission counselor will contact you and send the batch routine and payment details (bKash / Nagad / Bank). You can also take the free demo class link first if you wish.",
          },
        ],
      },
      {
        question: "5. Is there any special facility for working professionals?",
        answer: [{ text: "Special Friday batch and evening classes." }],
      },
      {
        question: "6. Can those with very weak basics get started?",
        answer: [
          { text: "Of course they can. Special care will be taken for the weak." },
        ],
      },
    ],
  },
  admission: {
    badge: "Sub-Assistant Engineer (SAE) • Limited seats",
    titleBefore: "Join ",
    titleHighlight: "Maktech Institute",
    titleAfter: " today, before the circular deadline passes.",
    description:
      "One right decision and regular, organized practice can change the direction of your Sub-Assistant Engineer career.",
    phoneLabel: "Maktech Admissions / WhatsApp:",
    phone: "+880 1897-669232",
    supportLabel: "Support hours:",
    supportHours: "10:00 AM – 10:00 PM",
    formTitle: "SAE Admission / Free Demo Registration",
    formSubtitle:
      "Provide the information below—the Maktech Institute team will contact you soon.",
    form: {
      nameLabel: "Your full name",
      namePlaceholder: "e.g. Md. Rafiuzzaman",
      phoneLabel: "Mobile / WhatsApp number",
      phonePlaceholder: "01XXXXXXXXX",
      trackLabel: "Post track (Active)",
      trackValue: "Sub-Assistant Engineer (SAE)",
      departmentLabel: "Department",
      goalLabel: "What would you like to do?",
      goals: [
        { value: "Direct Admission", label: "Direct admission to the SAE batch" },
        { value: "Free Demo Class", label: "Free demo class" },
      ],
      submit: "Complete registration",
      successTitle: "Your registration has been received successfully!",
      successDescription:
        "Maktech Institute's admission counselor will send the SAE routine and batch details to your WhatsApp number very soon.",
    },
  },
  footer: {
    copyrightBrand: "2026 Maktech Institute",
    copyrightSuffix: ". All rights reserved.",
    reference:
      "Active Admission: Sub-Assistant Engineer (SAE) • Circular Reference: APSCL, Petrobangla, NWPGCL, TCB, BFRI & BUET",
  },
  modal: {
    brandLabel: "Maktech Institute",
    modes: {
      admission: {
        badge: "SAE Admission",
        title: "Confirm your seat in the SAE batch",
        subtitle:
          "Provide your information—our mentor team will send you the right SAE batch guideline.",
      },
      demo: {
        badge: "Free Demo Class",
        title: "Book a free demo class & roadmap",
        subtitle:
          "Try a free demo class first—then decide on the main SAE batch.",
      },
    },
    form: {
      nameLabel: "Your name",
      namePlaceholder: "Enter your full name",
      phoneLabel: "WhatsApp / Mobile number",
      phonePlaceholder: "01XXXXXXXXX",
      trackLabel: "Post track",
      trackValue: "Sub-Assistant Engineer",
      departmentLabel: "Department",
      submit: "Confirm",
      successTitle: "Thank you! Your request has been received.",
      successDescription:
        "The Maktech Institute team will contact you on your number very soon.",
    },
  },
  popup: {
    badge: "18 December batch launch alert",
    titleBefore: "Only ",
    titleAfter: " days left for the new SAE (Electrical & Electronics) batch to start!",
    description: [
      { text: "Orientation and main live classes start from " },
      { text: "18 December, 2026", tone: "strong" },
      {
        text: ". Confirm your seat or a ",
      },
      { text: "free demo class", tone: "strong" },
      { text: " today, before the seats are full." },
    ],
    dayLabel: "Days",
    hourLabel: "Hours",
    minLabel: "Mins",
    secLabel: "Secs",
    points: [
      "48 live classes based on BUET, PSC and DPI patterns",
      "Special Friday batch for working professionals and lifetime recordings",
      "Basic care from zero for weak students",
    ],
    primaryCta: "Confirm your seat now",
    secondaryCta: "Take a free demo class",
  },
};
