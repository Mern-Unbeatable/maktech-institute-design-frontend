import type { LucideIcon } from "lucide-react";
import {
  Award,
  BanknoteArrowUp,
  Bell,
  BookMarked,
  BookOpen,
  Calendar,
  CircleHelp,
  ClipboardCheck,
  CreditCard,
  FolderGit2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Layers,
  LayoutDashboard,
  Library,
  LineChart,
  Link2,
  MessageSquare,
  Percent,
  Settings,
  Share2,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  User,
  UserStar,
  Users,
  Wallet,
} from "lucide-react";

import type { UserRole } from "@/features/auth/types";

export interface DashboardNavItem {
  id: string;
  name: string;
  nameBn?: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface DashboardRoleNavConfig {
  role: UserRole;
  sectionTitle: string;
  sectionTitleBn: string;
  items: DashboardNavItem[];
}

/**
 * Centralized dashboard navigation configuration object.
 * Defines page name, route path, icon, and role groupings for all 4 roles:
 * - Student (Learner LMS)
 * - Instructor (Faculty Desk)
 * - Affiliate (Partner Console)
 * - Admin (HQ Administration)
 *
 * All navigation targets are real page routes without query parameter tabs.
 */
export const DASHBOARD_NAV_CONFIG: Record<UserRole, DashboardRoleNavConfig> = {
  student: {
    role: "student",
    sectionTitle: "STUDENT NAVIGATION",
    sectionTitleBn: "শিক্ষার্থী মেনু",
    items: [
      {
        id: "my-courses",
        name: "My Courses",
        nameBn: "আমার কোর্সসমূহ",
        href: "/student/dashboard",
        icon: Layers,
      },
      {
        id: "resources",
        name: "Resources",
        nameBn: "রিসোর্স",
        href: "/student/dashboard/resources",
        icon: FolderGit2,
      },
      {
        id: "progress",
        name: "Progress",
        nameBn: "অগ্রগতি",
        href: "/student/dashboard/progress",
        icon: TrendingUp,
      },
      {
        id: "certificates",
        name: "Certificates",
        nameBn: "সার্টিফিকেট",
        href: "/student/dashboard/certificates",
        icon: Award,
      },
      {
        id: "community",
        name: "Community",
        nameBn: "কমিউনিটি",
        href: "/student/dashboard/community",
        icon: Users,
      },
      {
        id: "chat",
        name: "Chat",
        nameBn: "মেসেজ",
        href: "/student/dashboard/chat",
        icon: MessageSquare,
        badge: "3",
      },
      {
        id: "mak-ai",
        name: "Mak AI",
        nameBn: "ম্যাক এআই",
        href: "/student/dashboard/ai",
        icon: Sparkles,
      },
      {
        id: "ebooks",
        name: "E-Books",
        nameBn: "ই-বুকস",
        href: "/student/dashboard/ebooks",
        icon: BookMarked,
      },
      {
        id: "notifications",
        name: "Notifications",
        nameBn: "বিজ্ঞপ্তি",
        href: "/student/dashboard/notifications",
        icon: Bell,
      },
      {
        id: "profile",
        name: "Profile",
        nameBn: "প্রোফাইল",
        href: "/student/dashboard/profile",
        icon: User,
      },
    ],
  },

  instructor: {
    role: "instructor",
    sectionTitle: "INSTRUCTOR NAVIGATION",
    sectionTitleBn: "প্রশিক্ষক মেনু",
    items: [
      {
        id: "overview",
        name: "Dashboard Overview",
        nameBn: "ড্যাশবোর্ড",
        href: "/instructor/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "my-courses",
        name: "My Courses",
        nameBn: "আমার কোর্সসমূহ",
        href: "/instructor/dashboard/courses",
        icon: Layers,
      },
      {
        id: "my-students",
        name: "My Students",
        nameBn: "আমার শিক্ষার্থী",
        href: "/instructor/dashboard/students",
        icon: GraduationCap,
      },
      {
        id: "my-classes",
        name: "My Classes",
        nameBn: "আমার ক্লাস",
        href: "/instructor/dashboard/classes",
        icon: Calendar,
      },
      {
        id: "exams",
        name: "Exams & Assessments",
        nameBn: "পরীক্ষা ও মূল্যায়ন",
        href: "/instructor/dashboard/exams",
        icon: ClipboardCheck,
      },
      {
        id: "resources",
        name: "Resources",
        nameBn: "রিসোর্স",
        href: "/instructor/dashboard/resources",
        icon: FolderGit2,
      },
      {
        id: "community",
        name: "Community",
        nameBn: "কমিউনিটি",
        href: "/instructor/dashboard/community",
        icon: Users,
      },
      {
        id: "chat",
        name: "Chat",
        nameBn: "মেসেজ",
        href: "/instructor/dashboard/chat",
        icon: MessageSquare,
      },
      {
        id: "affiliate-promo",
        name: "Affiliate & Promo",
        nameBn: "অ্যাফিলিয়েট ও প্রমো",
        href: "/instructor/dashboard/affiliate",
        icon: Tag,
      },
      {
        id: "earnings",
        name: "Earnings",
        nameBn: "আয়",
        href: "/instructor/dashboard/earnings",
        icon: Wallet,
      },
      {
        id: "notifications",
        name: "Notifications",
        nameBn: "বিজ্ঞপ্তি",
        href: "/instructor/dashboard/notifications",
        icon: Bell,
      },
      {
        id: "profile",
        name: "Profile",
        nameBn: "প্রোফাইল",
        href: "/instructor/dashboard/profile",
        icon: User,
      },
    ],
  },

  affiliate: {
    role: "affiliate",
    sectionTitle: "AFFILIATE NAVIGATION",
    sectionTitleBn: "অ্যাফিলিয়েট মেনু",
    items: [
      {
        id: "overview",
        name: "Partner Console",
        nameBn: "পার্টনার কনসোল",
        href: "/affiliate/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "referral-links",
        name: "Campaign Links",
        nameBn: "ক্যাম্পেইন লিংক",
        href: "/affiliate/dashboard/links",
        icon: Share2,
      },
      {
        id: "conversions",
        name: "Conversions & Clicks",
        nameBn: "কনভার্সন ও ক্লিক",
        href: "/affiliate/dashboard/conversions",
        icon: TrendingUp,
      },
      {
        id: "payouts",
        name: "Commission Statements",
        nameBn: "কমিশন বিবরণী",
        href: "/affiliate/dashboard/payouts",
        icon: CreditCard,
      },
      {
        id: "marketing-assets",
        name: "Creative Media Assets",
        nameBn: "বিজ্ঞাপন মিডিয়া",
        href: "/affiliate/dashboard/assets",
        icon: FolderGit2,
      },
      {
        id: "notifications",
        name: "Notifications",
        nameBn: "বিজ্ঞপ্তি",
        href: "/affiliate/dashboard/notifications",
        icon: Bell,
      },
      {
        id: "profile",
        name: "Profile",
        nameBn: "প্রোফাইল",
        href: "/affiliate/dashboard/profile",
        icon: User,
      },
    ],
  },

  admin: {
    role: "admin",
    sectionTitle: "Admin Dashboard",
    sectionTitleBn: "অ্যাডমিন ড্যাশবোর্ড",
    items: [
      {
        id: "overview",
        name: "Dashboard Overview",
        nameBn: "ড্যাশবোর্ড ওভারভিউ",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "courses",
        name: "Course Management",
        nameBn: "কোর্স ম্যানেজমেন্ট",
        href: "/admin/dashboard/courses",
        icon: BookOpen,
      },
      {
        id: "students",
        name: "Student Management",
        nameBn: "স্টুডেন্ট ম্যানেজমেন্ট",
        href: "/admin/dashboard/students",
        icon: User,
      },
      {
        id: "instructors",
        name: "Instructor Management",
        nameBn: "ইন্সট্রাক্টর ম্যানেজমেন্ট",
        href: "/admin/dashboard/instructors",
        icon: UserStar,
      },
      {
        id: "affiliates",
        name: "Affiliate Management",
        nameBn: "অ্যাফিলিয়েট ম্যানেজমেন্ট",
        href: "/admin/dashboard/affiliates",
        icon: Link2,
      },
      {
        id: "promo-codes",
        name: "Promo Code",
        nameBn: "প্রোমো কোড",
        href: "/admin/dashboard/promo-codes",
        icon: Percent,
      },
      {
        id: "categories",
        name: "Categories",
        nameBn: "ক্যাটাগরি",
        href: "/admin/dashboard/categories",
        icon: Layers,
      },
      {
        id: "community",
        name: "Community",
        nameBn: "কমিউনিটি",
        href: "/admin/dashboard/community",
        icon: Users,
      },
      {
        id: "chat",
        name: "Chat",
        nameBn: "চ্যাট",
        href: "/admin/dashboard/chat",
        icon: MessageSquare,
      },
      {
        id: "certificates",
        name: "Certificates",
        nameBn: "সার্টিফিকেট",
        href: "/admin/dashboard/certificates",
        icon: GraduationCap,
      },
      {
        id: "store",
        name: "Store",
        nameBn: "স্টোর",
        href: "/admin/dashboard/store",
        icon: Store,
      },
      {
        id: "book-orders",
        name: "Book Order",
        nameBn: "বুক অর্ডার",
        href: "/admin/dashboard/book-orders",
        icon: Library,
      },
      {
        id: "analytics",
        name: "Analytics",
        nameBn: "অ্যানালিটিক্স",
        href: "/admin/dashboard/analytics",
        icon: LineChart,
      },
      {
        id: "payouts",
        name: "Payout Request",
        nameBn: "পেআউট রিকোয়েস্ট",
        href: "/admin/dashboard/payouts",
        icon: BanknoteArrowUp,
      },
      {
        id: "help-center",
        name: "Help Center",
        nameBn: "হেল্প সেন্টার",
        href: "/admin/dashboard/help-center",
        icon: HeartHandshake,
      },
      {
        id: "instructor-requests",
        name: "Instructor Request",
        nameBn: "ইন্সট্রাক্টর রিকোয়েস্ট",
        href: "/admin/dashboard/instructor-requests",
        icon: Handshake,
      },
      {
        id: "faq",
        name: "FAQ",
        nameBn: "প্রায়শই জিজ্ঞাসিত প্রশ্ন",
        href: "/admin/dashboard/faq",
        icon: CircleHelp,
      },
      {
        id: "settings",
        name: "Settings",
        nameBn: "সেটিংস",
        href: "/admin/dashboard/settings",
        icon: Settings,
      },
      {
        id: "notifications",
        name: "Notifications",
        nameBn: "বিজ্ঞপ্তি",
        href: "/admin/dashboard/notifications",
        icon: Bell,
      },
      {
        id: "profile",
        name: "Profile",
        nameBn: "প্রোফাইল",
        href: "/admin/dashboard/profile",
        icon: User,
      },
    ],
  },
};
