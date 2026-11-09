import type { LucideIcon } from "lucide-react";
import {
  Award,
  BarChart2,
  Bell,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Share2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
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
        href: "/student/dashboard?tab=resources",
        icon: FolderGit2,
      },
      {
        id: "progress",
        name: "Progress",
        nameBn: "অগ্রগতি",
        href: "/student/dashboard?tab=progress",
        icon: TrendingUp,
      },
      {
        id: "certificates",
        name: "Certificates",
        nameBn: "সার্টিফিকেট",
        href: "/student/dashboard?tab=certificates",
        icon: Award,
      },
      {
        id: "community",
        name: "Community",
        nameBn: "কমিউনিটি",
        href: "/student/dashboard?tab=community",
        icon: Users,
      },
      {
        id: "chat",
        name: "Chat",
        nameBn: "মেসেজ",
        href: "/student/dashboard?tab=chat",
        icon: MessageSquare,
        badge: "3",
      },
      {
        id: "mak-ai",
        name: "Mak AI",
        nameBn: "ম্যাক এআই",
        href: "/student/dashboard?tab=ai",
        icon: Sparkles,
      },
      {
        id: "ebooks",
        name: "E-Books",
        nameBn: "ই-বুকস",
        href: "/student/dashboard?tab=ebooks",
        icon: BookMarked,
      },
      {
        id: "notifications",
        name: "Notifications",
        nameBn: "বিজ্ঞপ্তি",
        href: "/student/dashboard?tab=notifications",
        icon: Bell,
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
        name: "Faculty Desk",
        nameBn: "ফ্যাকাল্টি ডেস্ক",
        href: "/instructor/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "active-batches",
        name: "Active Batches",
        nameBn: "সক্রিয় ব্যাচ",
        href: "/instructor/dashboard?tab=batches",
        icon: Layers,
      },
      {
        id: "live-classes",
        name: "Live Classes",
        nameBn: "লাইভ ক্লাস",
        href: "/instructor/dashboard?tab=live",
        icon: Calendar,
      },
      {
        id: "submissions",
        name: "Submissions",
        nameBn: "এসাইনমেন্ট সাবমিশন",
        href: "/instructor/dashboard?tab=submissions",
        icon: CheckCircle2,
      },
      {
        id: "students",
        name: "My Students",
        nameBn: "শিক্ষার্থীবৃন্দ",
        href: "/instructor/dashboard?tab=students",
        icon: GraduationCap,
      },
      {
        id: "earnings",
        name: "Honorarium & Payouts",
        nameBn: "সম্মানী ও পে-আউট",
        href: "/instructor/dashboard?tab=payouts",
        icon: CreditCard,
      },
      {
        id: "messages",
        name: "Student Inquiries",
        nameBn: "শিক্ষার্থী বার্তা",
        href: "/instructor/dashboard?tab=chat",
        icon: MessageSquare,
      },
      {
        id: "notifications",
        name: "Notifications",
        nameBn: "বিজ্ঞপ্তি",
        href: "/instructor/dashboard?tab=notifications",
        icon: Bell,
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
        href: "/affiliate/dashboard?tab=links",
        icon: Share2,
      },
      {
        id: "conversions",
        name: "Conversions & Clicks",
        nameBn: "কনভার্সন ও ক্লিক",
        href: "/affiliate/dashboard?tab=conversions",
        icon: TrendingUp,
      },
      {
        id: "payouts",
        name: "Commission Statements",
        nameBn: "কমিশন বিবরণী",
        href: "/affiliate/dashboard?tab=payouts",
        icon: CreditCard,
      },
      {
        id: "marketing-assets",
        name: "Creative Media Assets",
        nameBn: "বিজ্ঞাপন মিডিয়া",
        href: "/affiliate/dashboard?tab=assets",
        icon: FolderGit2,
      },
      {
        id: "notifications",
        name: "Notifications",
        nameBn: "বিজ্ঞপ্তি",
        href: "/affiliate/dashboard?tab=notifications",
        icon: Bell,
      },
    ],
  },

  admin: {
    role: "admin",
    sectionTitle: "ADMIN NAVIGATION",
    sectionTitleBn: "অ্যাডমিন মেনু",
    items: [
      {
        id: "overview",
        name: "Institution HQ",
        nameBn: "ইনস্টিটিউশন এইচকিউ",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "courses",
        name: "Course Catalog",
        nameBn: "কোর্স ক্যাটালগ",
        href: "/admin/dashboard?tab=courses",
        icon: BookOpen,
      },
      {
        id: "batches",
        name: "Batch Management",
        nameBn: "ব্যাচ ম্যানেজমেন্ট",
        href: "/admin/dashboard?tab=batches",
        icon: Layers,
      },
      {
        id: "faculty",
        name: "Faculty Roster",
        nameBn: "শিক্ষক তালিকা",
        href: "/admin/dashboard?tab=faculty",
        icon: UserCheck,
      },
      {
        id: "students",
        name: "Enrolled Students",
        nameBn: "শিক্ষার্থীবৃন্দ",
        href: "/admin/dashboard?tab=students",
        icon: GraduationCap,
      },
      {
        id: "certificates",
        name: "Credential Registry",
        nameBn: "সার্টিফিকেট রেজিস্ট্রি",
        href: "/admin/dashboard?tab=certificates",
        icon: ShieldCheck,
      },
      {
        id: "finance",
        name: "Financial Reports",
        nameBn: "আর্থিক প্রতিবেদন",
        href: "/admin/dashboard?tab=finance",
        icon: BarChart2,
      },
      {
        id: "audit",
        name: "Compliance & Audit",
        nameBn: "অডিট ও নিরাপত্তা",
        href: "/admin/dashboard?tab=audit",
        icon: FileText,
      },
    ],
  },
};

