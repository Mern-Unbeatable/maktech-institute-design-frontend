import type { ProductDto } from "@/features/products/types";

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
  slug?: string;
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
  studentId: string;
  name: string;
  nameBn?: string;
  email: string;
  phone?: string | null;
  courseId: string;
  courseTitle: string;
  courseTitleBn?: string;
  deliveryType: AdminStudentDeliveryType;
  enrolledDate: string;
  enrolledDateBn?: string;
  progressPercent: number;
  attendancePercent: number;
  statusTone: AdminEnrolledStudentStatusTone;
  completedLessons?: number;
  totalLessons?: number;
}

export interface AdminStudentManagementDto {
  stats: AdminCourseStatDto[];
  courseOptions: AdminStudentCourseOptionDto[];
  students: AdminManagedStudentDto[];
}

export type AdminInstructorStatus = "active" | "suspend";

export interface AdminManagedInstructorDto {
  id: string;
  name: string;
  nameBn?: string;
  email: string;
  phone: string;
  assignedCourseCount: number;
  status: AdminInstructorStatus;
}

export interface AdminInstructorManagementDto {
  stats: AdminCourseStatDto[];
  instructors: AdminManagedInstructorDto[];
}

export type AdminAffiliateStatus = "new" | "active" | "suspended";

export type AdminAffiliateRole = "instructor" | "affiliate";

export interface AdminManagedAffiliateDto {
  id: string;
  name: string;
  nameBn?: string;
  role: AdminAffiliateRole;
  email: string;
  phone: string;
  promoName: string;
  discountPercent: number;
  commissionPercent: number;
  status: AdminAffiliateStatus;
}

export interface AdminAffiliateManagementDto {
  stats: AdminCourseStatDto[];
  affiliates: AdminManagedAffiliateDto[];
}

export interface AdminAffiliateReferralCourseDto {
  id: string;
  name: string;
  nameBn?: string;
  price: number;
  discountPercent: number;
  commission: number;
}

export interface AdminAffiliateDetailsDto {
  id: string;
  name: string;
  nameBn?: string;
  email: string;
  phone: string;
  promoName: string;
  discountPercent: number;
  commissionPercent: number;
  joinedLabel: string;
  joinedLabelBn?: string;
  referralCourses: AdminAffiliateReferralCourseDto[];
}

export type AdminPromoCodeStatus = "active" | "disabled" | "expired";

export type AdminPromoDiscountType = "percentage" | "fixed";

export interface AdminManagedPromoCodeDto {
  id: string;
  code: string;
  discountType: AdminPromoDiscountType;
  discountValue: number;
  status: AdminPromoCodeStatus;
  /** ISO date (yyyy-mm-dd) */
  expiryDate: string;
  /** Display name, e.g. "Save 100" (distinct from the redeemable `code`) */
  name: string;
  applicableCategory: string;
  applicableCourses: string[];
}

export interface AdminPromoCodeManagementDto {
  promoCodes: AdminManagedPromoCodeDto[];
}

export interface AdminCourseCategoryDto {
  id: string;
  name: string;
}

export interface AdminCategoryManagementDto {
  categories: AdminCourseCategoryDto[];
}

export type AdminEbookStatus = "published" | "draft";

/** E-book row in the admin store: the public product DTO plus its publishing status. */
export type AdminManagedEbookDto = ProductDto & {
  status: AdminEbookStatus;
};

/** One row of the admin "Instructor Request" table. */
export interface AdminInstructorRequestDto {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  speciality: string;
}

export interface AdminInstructorRequestManagementDto {
  requests: AdminInstructorRequestDto[];
}

export type AdminHelpRequestStatus = "new" | "resolved" | "rejected";

/** One row of the admin "Help Center" table. */
export interface AdminHelpRequestDto {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: AdminHelpRequestStatus;
}

export interface AdminHelpCenterManagementDto {
  requests: AdminHelpRequestDto[];
}

export type AdminPayoutRequestStatus = "pending" | "approved" | "paid" | "rejected";

/** One row of the admin "Payout Requests" table. Amounts are in whole units of their column currency. */
export interface AdminPayoutRequestDto {
  id: string;
  name: string;
  nameBn?: string;
  email: string;
  /** Whether the payout belongs to an instructor or an affiliate partner. */
  role: AdminAffiliateRole;
  /** USD */
  totalEarnings: number;
  /** USD */
  requested: number;
  /** BDT */
  pending: number;
  accountNumber: string;
  /** ISO timestamp of the request */
  requestedAt: string;
  status: AdminPayoutRequestStatus;
}

export interface AdminPayoutRequestManagementDto {
  requests: AdminPayoutRequestDto[];
}

/** How a headline analytics value is rendered. */
export type AdminAnalyticsStatFormat = "taka" | "usd" | "compact";

export type AdminAnalyticsIconName =
  | "BarChart3"
  | "BookOpen"
  | "ShoppingBag"
  | "Layers"
  | "Users"
  | "TrendingUp";

/** One headline tile on the admin analytics page. Label comes from i18n by `id`. */
export interface AdminAnalyticsStatDto {
  id: string;
  value: number;
  format: AdminAnalyticsStatFormat;
  iconName: AdminAnalyticsIconName;
}

/** Product kind used by the analytics top-products / category-performance filters. */
export type AdminAnalyticsProductKind = "course" | "ebook";

/** One ranked product row on the analytics "Top performing products" card. */
export interface AdminTopProductDto {
  id: string;
  name: string;
  nameBn?: string;
  kind: AdminAnalyticsProductKind;
  /** Two-letter avatar initials shown in the product tile. */
  initials: string;
  purchases: number;
  /** Revenue in BDT (integer taka). */
  revenue: number;
}

/** One category bar on the analytics "Category performance" card. */
export interface AdminCategoryPerformanceDto {
  id: string;
  label: string;
  labelBn?: string;
  kind: AdminAnalyticsProductKind;
  sales: number;
  /** Average order value in BDT. */
  aov: number;
  /** Revenue in BDT (integer taka). */
  revenue: number;
  /** 0–100 fill percent for the progress bar. */
  percent: number;
}

/** One ranked affiliate row on the analytics "Affiliate performance" card. */
export interface AdminAffiliatePerformanceDto {
  id: string;
  name: string;
  nameBn?: string;
  role: AdminAffiliateRole;
  status: AdminAffiliateStatus;
  /** Two-letter avatar initials. */
  initials: string;
  /** Referred sales revenue in BDT. */
  referredSales: number;
  /** Total commission earned in BDT. */
  commission: number;
  /** Commission already paid out in BDT. */
  commissionPaid: number;
  /** Commission still pending in BDT. */
  commissionPending: number;
}

/** One ranked promo row on the analytics "Promo code effectiveness" card. */
export interface AdminPromoEffectivenessDto {
  id: string;
  code: string;
  name: string;
  nameBn?: string;
  status: AdminPromoCodeStatus;
  redemptions: number;
  /** Total discount given in BDT. */
  discountGiven: number;
  /** Revenue attributed to this promo in BDT. */
  revenueAttributed: number;
}

export interface AdminAnalyticsDto {
  stats: AdminAnalyticsStatDto[];
  revenuePoints: AdminRevenuePointDto[];
  courseTypeSlices: AdminCourseTypeSliceDto[];
  paidEnrollmentsValue: string;
  topProducts: AdminTopProductDto[];
  categoryPerformance: AdminCategoryPerformanceDto[];
  affiliatePerformance: AdminAffiliatePerformanceDto[];
  promoEffectiveness: AdminPromoEffectivenessDto[];
}

/** One row of the admin "Regular Customer Orders" table. */
export interface AdminBookOrderDto {
  /** Stable internal id (React key). */
  id: string;
  /** Display order number, e.g. "ORD-1001". */
  orderNumber: string;
  customerName: string;
  email: string;
  category: string;
  bookName: string;
  items: number;
  total: number;
  currency: "BDT" | "USD";
  /** ISO date-time of the order. */
  orderedAt: string;
}

export interface AdminBookOrderManagementDto {
  orders: AdminBookOrderDto[];
}

export interface AdminEbookStoreManagementDto {
  ebooks: AdminManagedEbookDto[];
  totalOrders: number;
  storeRevenue: number;
}

export type AdminInstructorCourseStatus = "inProgress" | "completed";

export interface AdminInstructorAssignedCourseDto {
  id: string;
  name: string;
  nameBn?: string;
  category: string;
  categoryBn?: string;
  totalClasses: number;
  completedClasses: number;
  progressPercent: number;
  students: number;
  status: AdminInstructorCourseStatus;
  href?: string;
}

export interface AdminInstructorDetailsStatsDto {
  assignedCourses: number;
  totalStudents: number;
  totalClasses: number;
  completedClasses: number;
  completedPercent: number;
}

export interface AdminInstructorDetailsDto {
  id: string;
  name: string;
  nameBn?: string;
  title: string;
  titleBn?: string;
  email: string;
  phone: string;
  avatarUrl: string;
  joinedLabel: string;
  joinedLabelBn?: string;
  status: AdminInstructorStatus;
  stats: AdminInstructorDetailsStatsDto;
  courses: AdminInstructorAssignedCourseDto[];
}

export interface AdminAssignableCourseDto {
  id: string;
  name: string;
  nameBn?: string;
  totalClasses: number;
  enrolledCount: number;
}

export type AdminFaqCategoryId =
  | "generalQuestions"
  | "courseEnrollment"
  | "liveCourse"
  | "preRecordCourses"
  | "freeCourses"
  | "paymentsRefunds"
  | "certificates";

export interface AdminFaqItemDto {
  id: string;
  question: string;
  answer: string;
}

export interface AdminFaqManagementDto {
  itemsByCategory: Record<AdminFaqCategoryId, AdminFaqItemDto[]>;
}

export type AdminModeratorAccessId =
  | "overview"
  | "bookings"
  | "customers"
  | "services"
  | "categories"
  | "reviews"
  | "blogPost"
  | "ads"
  | "messages";

export type AdminModeratorStatus = "active" | "disabled";

export interface AdminModeratorDto {
  id: string;
  name: string;
  email: string;
  accessIds: AdminModeratorAccessId[];
  status: AdminModeratorStatus;
}

export interface AdminRolePermissionManagementDto {
  moderators: AdminModeratorDto[];
}

/** Checkout upsell rule — when cart matches trigger, offer another course at a special price. */
export type AdminUpsellTriggerType = "category" | "course";

export type AdminUpsellStatus = "active" | "disabled";

export interface AdminUpsellCourseOptionDto {
  id: string;
  slug: string;
  title: string;
  titleBn: string;
  categoryId: string;
  categoryLabel: string;
  /** Key used by checkout matching (e.g. "digital-marketing", "full-stack"). */
  categoryKey: string;
  defaultPrice: number;
  thumbnail: string;
}

export interface AdminUpsellCategoryOptionDto {
  id: string;
  label: string;
  labelBn: string;
  categoryKey: string;
}

export interface AdminUpsellOfferDto {
  id: string;
  triggerType: AdminUpsellTriggerType;
  /** Present when triggerType === "category". */
  triggerCategoryId?: string;
  triggerCategoryLabel: string;
  triggerCategoryLabelBn: string;
  triggerCategoryKey: string;
  /** Present when triggerType === "course". */
  triggerCourseId?: string;
  triggerCourseTitle?: string;
  triggerCourseTitleBn?: string;
  offerCourseId: string;
  offerCourseSlug: string;
  offerCourseTitle: string;
  offerCourseTitleBn: string;
  offerDescription: string;
  offerDescriptionBn: string;
  offerFeatures: string;
  offerFeaturesBn: string;
  originalPrice: number;
  discountedPrice: number;
  status: AdminUpsellStatus;
  thumbnail: string;
}

export interface AdminUpsellOfferManagementDto {
  offers: AdminUpsellOfferDto[];
  courseOptions: AdminUpsellCourseOptionDto[];
  categoryOptions: AdminUpsellCategoryOptionDto[];
}
