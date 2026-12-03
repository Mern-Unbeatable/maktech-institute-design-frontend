export type AdminMetricIconName =
  | "Banknote"
  | "Users"
  | "UserStar"
  | "BookOpen"
  | "Wallet"
  | "Layers"
  | "Link2"
  | "ShoppingBag"
  | "Store"
  | "HandCoins";

export interface AdminMetricDto {
  id: string;
  label: string;
  labelBn?: string;
  value: string;
  iconName: AdminMetricIconName;
}

export interface AdminRevenuePointDto {
  month: string;
  monthBn?: string;
  courseRevenue: number;
  storeRevenue: number;
}

export interface AdminCourseTypeSliceDto {
  id: string;
  label: string;
  labelBn?: string;
  percent: number;
  color: string;
}

export type AdminActivityIconName =
  | "UserPlus"
  | "BookOpen"
  | "HandCoins"
  | "Award";

export interface AdminActivityDto {
  id: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  timeAgo: string;
  timeAgoBn?: string;
  iconName: AdminActivityIconName;
}

export interface AdminDashboardOverviewDto {
  adminName: string;
  metrics: AdminMetricDto[];
  revenuePoints: AdminRevenuePointDto[];
  courseTypeSlices: AdminCourseTypeSliceDto[];
  paidEnrollmentsLabel: string;
  paidEnrollmentsValue: string;
  activities: AdminActivityDto[];
}

export type AdminCourseStatus = "active" | "completed" | "upcoming" | "draft";

export interface AdminCourseStatDto {
  id: string;
  labelKey: string;
  value: string;
}

export interface AdminManagedCourseDto {
  id: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  thumbnail: string;
  badges: string[];
  badgesBn?: string[];
  status: AdminCourseStatus;
  availableSeats: number;
  totalSeats: number;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  startDate?: string;
  startDateBn?: string;
  href: string;
}

export interface AdminCourseManagementDto {
  stats: AdminCourseStatDto[];
  courses: AdminManagedCourseDto[];
}

export type AdminEnrolledStudentStatusTone = "active" | "danger";

export interface AdminEnrolledStudentDto {
  id: string;
  name: string;
  nameBn?: string;
  email: string;
  enrolledDate: string;
  enrolledDateBn?: string;
  progressPercent: number;
  attendancePercent: number;
  statusTone: AdminEnrolledStudentStatusTone;
}

export type AdminStudentDeliveryType = "live" | "offline" | "recorded" | "free";

export interface AdminStudentCourseOptionDto {
  id: string;
  label: string;
  labelBn?: string;
}

export interface AdminManagedStudentDto {
  id: string;
  name: string;
  nameBn?: string;
  email: string;
  phone?: string;
  courseId: string;
  courseTitle: string;
  courseTitleBn?: string;
  deliveryType: AdminStudentDeliveryType;
  enrolledDate: string;
  enrolledDateBn?: string;
  progressPercent: number;
  attendancePercent: number;
  statusTone: AdminEnrolledStudentStatusTone;
  completedLessons: number;
  totalLessons: number;
}

export interface AdminStudentManagementDto {
  stats: AdminCourseStatDto[];
  courseOptions: AdminStudentCourseOptionDto[];
  students: AdminManagedStudentDto[];
}
