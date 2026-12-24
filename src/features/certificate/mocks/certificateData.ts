import { CertificateRecordDto, SampleCertificateDto } from "../types";

export const sampleCertificatesEn: SampleCertificateDto[] = [
  { id: "MT-2024-FS8902", course: "Full-Stack Web Development" },
  { id: "MT-2024-AI5410", course: "AI & Machine Learning" },
  { id: "MT-2024-CY7719", course: "Cyber Security Masterclass" },
];

export const sampleCertificatesBn: SampleCertificateDto[] = [
  { id: "MT-2024-FS8902", course: "ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট" },
  { id: "MT-2024-AI5410", course: "এআই ও মেশিন লার্নিং" },
  { id: "MT-2024-CY7719", course: "সাইবার সিকিউরিটি মাস্টারক্লাস" },
];

export const mockCertificatesEn: Record<string, CertificateRecordDto> = {
  "MT-2024-FS8902": {
    certificateId: "MT-2024-FS8902",
    studentName: "Alex Mercer",
    courseTitle: "Full-Stack Web Development Bootcamp",
    courseSlug: "web-development",
    issueDate: "October 15, 2024",
    grade: "Distinction (GPA 3.95 / 4.00)",
    credentialHash: "0x89fa24bc0192e47a98d30e1fa67cb409b8",
    instructorName: "Engr. Mahmudul Hasan & Core Mentors",
    certificateImageUrl: "/courses/course-certificate.svg",
    status: "verified",
    accreditation: "MakTech Institute Academic Directorate & Technical Council",
  },
  "MT-2024-AI5410": {
    certificateId: "MT-2024-AI5410",
    studentName: "Sarah Jenkins",
    courseTitle: "AI & Machine Learning Engineering",
    courseSlug: "ai-data-science",
    issueDate: "September 20, 2024",
    grade: "High Honors (GPA 4.00 / 4.00)",
    credentialHash: "0x5410ce994821a38f729b110bc55ea1087d",
    instructorName: "Dr. Ayesha Siddiqa & AI Research Group",
    certificateImageUrl: "/courses/course-certificate.svg",
    status: "verified",
    accreditation: "MakTech Institute Academic Directorate & Technical Council",
  },
  "MT-2024-CY7719": {
    certificateId: "MT-2024-CY7719",
    studentName: "Tanvir Ahmed",
    courseTitle: "Cyber Security & Ethical Hacking Masterclass",
    courseSlug: "cyber-security",
    issueDate: "August 10, 2024",
    grade: "First Class with Honors (GPA 3.88 / 4.00)",
    credentialHash: "0x7719ad66291bc90a884ef45df02a6659c2",
    instructorName: "Kazi Farhan & Edge Defense Team",
    certificateImageUrl: "/courses/course-certificate.svg",
    status: "verified",
    accreditation: "MakTech Institute Academic Directorate & Technical Council",
  },
};

export const mockCertificatesBn: Record<string, CertificateRecordDto> = {
  "MT-2024-FS8902": {
    certificateId: "MT-2024-FS8902",
    studentName: "আলেক্স মার্সার",
    courseTitle: "ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট বুটক্যাম্প",
    courseSlug: "web-development",
    issueDate: "১৫ অক্টোবর, ২০২৪",
    grade: "ডিস্টিংশন (জিপিএ ৩.৯৫ / ৪.০০)",
    credentialHash: "0x89fa24bc0192e47a98d30e1fa67cb409b8",
    instructorName: "প্রকৌশলী মাহমুদুল হাসান এবং মেন্টরবৃন্দ",
    certificateImageUrl: "/courses/course-certificate.svg",
    status: "verified",
    accreditation: "ম্যাকটেক ইনস্টিটিউট একাডেমিক ডিরেক্টরেট ও টেকনিক্যাল কাউন্সিল",
  },
  "MT-2024-AI5410": {
    certificateId: "MT-2024-AI5410",
    studentName: "সারা জেনকিন্স",
    courseTitle: "এআই ও মেশিন লার্নিং ইঞ্জিনিয়ারিং",
    courseSlug: "ai-data-science",
    issueDate: "২০ সেপ্টেম্বর, ২০২৪",
    grade: "হাই অনার্স (জিপিএ ৪.০০ / ৪.০০)",
    credentialHash: "0x5410ce994821a38f729b110bc55ea1087d",
    instructorName: "ড. আয়েশা সিদ্দিকা এবং এআই রিসার্চ গ্রুপ",
    certificateImageUrl: "/courses/course-certificate.svg",
    status: "verified",
    accreditation: "ম্যাকটেক ইনস্টিটিউট একাডেমিক ডিরেক্টরেট ও টেকনিক্যাল কাউন্সিল",
  },
  "MT-2024-CY7719": {
    certificateId: "MT-2024-CY7719",
    studentName: "তানভীর আহমেদ",
    courseTitle: "সাইবার সিকিউরিটি ও এথিক্যাল হ্যাকিং মাস্টারক্লাস",
    courseSlug: "cyber-security",
    issueDate: "১০ আগস্ট, ২০২৪",
    grade: "ফার্স্ট ক্লাস উইথ অনার্স (জিপিএ ৩.৮৮ / ৪.০০)",
    credentialHash: "0x7719ad66291bc90a884ef45df02a6659c2",
    instructorName: "কাজী ফারহান ও এজ ডিফেন্স টিম",
    certificateImageUrl: "/courses/course-certificate.svg",
    status: "verified",
    accreditation: "ম্যাকটেক ইনস্টিটিউট একাডেমিক ডিরেক্টরেট ও টেকনিক্যাল কাউন্সিল",
  },
};

