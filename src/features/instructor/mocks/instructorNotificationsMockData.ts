import type { InstructorNotificationDto } from "../types";

/**
 * Mock rows transcribed from the "Notifications" design (teaching activity).
 * The first three are unread; the rest are already read.
 */
export const INSTRUCTOR_NOTIFICATIONS_MOCK_DATA: InstructorNotificationDto[] = [
  {
    id: "instructor-notification-1",
    title: "New assessment submission",
    titleBn: "নতুন অ্যাসেসমেন্ট জমা",
    message: "Amina submitted Campaign Strategy Quiz.",
    messageBn: "আমিনা Campaign Strategy Quiz জমা দিয়েছেন।",
    timestamp: "8 minutes ago",
    timestampBn: "৮ মিনিট আগে",
    isRead: false,
  },
  {
    id: "instructor-notification-2",
    title: "New student enrolled",
    titleBn: "নতুন শিক্ষার্থী ভর্তি",
    message: "Lydia joined Social Media Marketing.",
    messageBn: "লিডিয়া Social Media Marketing-এ যোগ দিয়েছেন।",
    timestamp: "1 hour ago",
    timestampBn: "১ ঘণ্টা আগে",
    isRead: false,
  },
  {
    id: "instructor-notification-3",
    title: "Class starts soon",
    titleBn: "ক্লাস শীঘ্রই শুরু হবে",
    message: "Campaign Strategy Workshop begins at 10:00.",
    messageBn: "Campaign Strategy Workshop সকাল ১০:০০-তে শুরু হবে।",
    timestamp: "2 hours ago",
    timestampBn: "২ ঘণ্টা আগে",
    isRead: false,
  },
  ...Array.from({ length: 8 }, (_, index): InstructorNotificationDto => ({
    id: `instructor-notification-${index + 4}`,
    title: "Student asked a question",
    titleBn: "শিক্ষার্থী একটি প্রশ্ন করেছেন",
    message: "Daniel posted in the Digital Marketing community.",
    messageBn: "ড্যানিয়েল Digital Marketing কমিউনিটিতে পোস্ট করেছেন।",
    timestamp: "Yesterday",
    timestampBn: "গতকাল",
    isRead: true,
  })),
];