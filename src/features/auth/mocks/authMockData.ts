import type { DemoAccountDto, UserRole } from "../types";

export const DEMO_ACCOUNTS: Record<UserRole, DemoAccountDto> = {
  student: {
    role: "student",
    name: "Tanvir Ahmed",
    email: "student@maktech.edu.bd",
    password: "password123",
    headline: "Full Stack Web Development • Batch 14",
    dashboardPath: "/student/dashboard",
    roleBadge: "Learner Portal",
    description: "Access enrolled courses, live class schedules, assignments & grades",
  },
  instructor: {
    role: "instructor",
    name: "Engr. Mahmudul Hasan",
    email: "instructor@maktech.edu.bd",
    password: "password123",
    headline: "Senior Lead Instructor • AI & Software Engineering",
    dashboardPath: "/instructor/dashboard",
    roleBadge: "Faculty Desk",
    description: "Manage course modules, student submissions, attendance & live sessions",
  },
  affiliate: {
    role: "affiliate",
    name: "Sabbir Hossain",
    email: "affiliate@maktech.edu.bd",
    password: "password123",
    headline: "Growth Partner • Level 3 Partner",
    dashboardPath: "/affiliate/dashboard",
    roleBadge: "Partner Console",
    description: "Track referral conversions, monthly payout statements & campaign links",
  },
  admin: {
    role: "admin",
    name: "Prof. Dr. Rafiqul Islam",
    email: "admin@maktech.edu.bd",
    password: "password123",
    headline: "Chief Academic Officer & Systems Administrator",
    dashboardPath: "/admin/dashboard",
    roleBadge: "Institution HQ",
    description: "Manage faculty roster, batch approvals, financial reports & campus operations",
  },
};

export const DEMO_ROLE_LIST: DemoAccountDto[] = [
  DEMO_ACCOUNTS.student,
  DEMO_ACCOUNTS.instructor,
  DEMO_ACCOUNTS.affiliate,
  DEMO_ACCOUNTS.admin,
];

