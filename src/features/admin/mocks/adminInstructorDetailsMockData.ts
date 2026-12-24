import type {
  AdminInstructorAssignedCourseDto,
  AdminInstructorDetailsDto,
} from "../types";

import { ADMIN_INSTRUCTORS_MOCK_DATA } from "./adminInstructorsMockData";

const SHARED_ASSIGNED_COURSES: AdminInstructorAssignedCourseDto[] = [
  {
    id: "course-1",
    name: "Advanced Neural Networks & Deep Learning",
    nameBn: "অ্যাডভান্সড নিউরাল নেটওয়ার্কস ও ডিপ লার্নিং",
    category: "Graphics Design",
    categoryBn: "গ্রাফিক্স ডিজাইন",
    totalClasses: 32,
    completedClasses: 26,
    progressPercent: 81,
    students: 385,
    status: "inProgress",
    href: "/admin/dashboard/courses/advanced-neural-networks",
  },
  {
    id: "course-2",
    name: "Advanced Neural Networks & Deep Learning",
    nameBn: "অ্যাডভান্সড নিউরাল নেটওয়ার্কস ও ডিপ লার্নিং",
    category: "Cyber Security",
    categoryBn: "সাইবার সিকিউরিটি",
    totalClasses: 40,
    completedClasses: 26,
    progressPercent: 81,
    students: 385,
    status: "inProgress",
    href: "/admin/dashboard/courses/cyber-security",
  },
  {
    id: "course-3",
    name: "Advanced Neural Networks & Deep Learning",
    nameBn: "অ্যাডভান্সড নিউরাল নেটওয়ার্কস ও ডিপ লার্নিং",
    category: "Graphics Design",
    categoryBn: "গ্রাফিক্স ডিজাইন",
    totalClasses: 40,
    completedClasses: 26,
    progressPercent: 81,
    students: 385,
    status: "inProgress",
    href: "/admin/dashboard/courses/graphics-design",
  },
  {
    id: "course-4",
    name: "Advanced Neural Networks & Deep Learning",
    nameBn: "অ্যাডভান্সড নিউরাল নেটওয়ার্কস ও ডিপ লার্নিং",
    category: "AI & Automation",
    categoryBn: "এআই ও অটোমেশন",
    totalClasses: 40,
    completedClasses: 26,
    progressPercent: 81,
    students: 385,
    status: "inProgress",
    href: "/admin/dashboard/courses/ai-automation",
  },
  {
    id: "course-5",
    name: "Advanced Neural Networks & Deep Learning",
    nameBn: "অ্যাডভান্সড নিউরাল নেটওয়ার্কস ও ডিপ লার্নিং",
    category: "AI & Data Science",
    categoryBn: "এআই ও ডেটা সায়েন্স",
    totalClasses: 40,
    completedClasses: 26,
    progressPercent: 81,
    students: 385,
    status: "inProgress",
    href: "/admin/dashboard/courses/ai-data-science",
  },
  {
    id: "course-6",
    name: "Advanced Neural Networks & Deep Learning",
    nameBn: "অ্যাডভান্সড নিউরাল নেটওয়ার্কস ও ডিপ লার্নিং",
    category: "Networking & IT Support",
    categoryBn: "নেটওয়ার্কিং ও আইটি সাপোর্ট",
    totalClasses: 40,
    completedClasses: 26,
    progressPercent: 81,
    students: 385,
    status: "inProgress",
    href: "/admin/dashboard/courses/networking-it-support",
  },
  {
    id: "course-7",
    name: "Advanced Neural Networks & Deep Learning",
    nameBn: "অ্যাডভান্সড নিউরাল নেটওয়ার্কস ও ডিপ লার্নিং",
    category: "Web Development",
    categoryBn: "ওয়েব ডেভেলপমেন্ট",
    totalClasses: 40,
    completedClasses: 40,
    progressPercent: 100,
    students: 385,
    status: "completed",
    href: "/admin/dashboard/courses/web-development",
  },
];

const PROFILE_EXTRAS: Record<
  string,
  Pick<
    AdminInstructorDetailsDto,
    "title" | "titleBn" | "avatarUrl" | "joinedLabel" | "joinedLabelBn" | "stats"
  >
> = {
  "ins-1": {
    title: "Senior Lead Instructor • Department of Computer Science & AI",
    titleBn: "সিনিয়র লিড ইনস্ট্রাক্টর • কম্পিউটার সায়েন্স ও এআই বিভাগ",
    avatarUrl: "/courses/instructor-alamgir.jpg",
    joinedLabel: "Sep 14, 2022 (2+ yrs)",
    joinedLabelBn: "১৪ সেপ্টেম্বর, ২০২২ (২+ বছর)",
    stats: {
      assignedCourses: 5,
      totalStudents: 1480,
      totalClasses: 142,
      completedClasses: 98,
      completedPercent: 100,
    },
  },
};

const DEFAULT_EXTRAS = PROFILE_EXTRAS["ins-1"]!;

export function getAdminInstructorDetails(
  id: string,
): AdminInstructorDetailsDto | null {
  const instructor = ADMIN_INSTRUCTORS_MOCK_DATA.instructors.find(
    (item) => item.id === id,
  );
  if (!instructor) return null;

  const extras = PROFILE_EXTRAS[id] ?? {
    ...DEFAULT_EXTRAS,
    avatarUrl: "/courses/instructor-alamgir.jpg",
    stats: {
      ...DEFAULT_EXTRAS.stats,
      assignedCourses: instructor.assignedCourseCount,
    },
  };

  return {
    id: instructor.id,
    name: instructor.name,
    nameBn: instructor.nameBn,
    email: instructor.email,
    phone: instructor.phone,
    status: instructor.status,
    title: extras.title,
    titleBn: extras.titleBn,
    avatarUrl: extras.avatarUrl,
    joinedLabel: extras.joinedLabel,
    joinedLabelBn: extras.joinedLabelBn,
    stats: extras.stats,
    courses: SHARED_ASSIGNED_COURSES,
  };
}
