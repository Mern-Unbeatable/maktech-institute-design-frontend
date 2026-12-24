import type { NotificationFeedItem } from "@/components/common/NotificationsListView";
import type { StudentCommunityPostDto, StudentResourceDto } from "@/features/student/types";

/** @deprecated Prefer `NotificationFeedItem` from the shared notifications view. */
export type InstructorNotificationDto = NotificationFeedItem;

export interface InstructorBenefitDto {
  id: string;
  title: string;
  description: string;
  iconName: "Globe" | "Award" | "Zap" | "Users" | string;
}

export interface InstructorHeroDataDto {
  title: string;
  description: string;
  benefits: InstructorBenefitDto[];
  imageSrc: string;
  imageAlt: string;
}

export interface InstructorSpecialityOptionDto {
  label: string;
  value: string;
}

export interface InstructorFormDataDto {
  title: string;
  description: string;
  disclaimer: string;
  submitButtonText: string;
  specialityOptions: InstructorSpecialityOptionDto[];
}

export interface InstructorPageDataDto {
  hero: InstructorHeroDataDto;
  form: InstructorFormDataDto;
}

export interface InstructorApplicationSubmissionDto {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  areaOfSpeciality: string;
  otherSpeciality?: string;
  address: string;
}

export interface InstructorSubmissionResponseDto {
  success: boolean;
  message: string;
}

// ----------------------------------------------------
// Instructor Dashboard Overview DTOs
// ----------------------------------------------------

export interface InstructorMetricDto {
  id: string;
  label: string;
  labelBn?: string;
  value: string | number;
  iconName: "BookOpen" | "Users" | "Calendar" | "ClipboardCheck" | "Star";
}

export interface InstructorAssignedCourseDto {
  id: string;
  slug: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  thumbnail: string;
  badges: string[];
  badgesBn?: string[];
  deliveryMode?: "online" | "offline";
  completedLessons: number;
  totalLessons: number;
  progressPercent: number;
  href: string;
}

export interface InstructorUpcomingClassDto {
  id: string;
  dayNumber: string;
  dayName: string;
  dayNameBn?: string;
  title: string;
  titleBn?: string;
  courseTitle: string;
  courseTitleBn?: string;
  timeString: string;
  timeStringBn?: string;
  isLive: boolean;
  actionHref?: string;
}

export interface InstructorStudentActivityDto {
  id: string;
  initials: string;
  studentName: string;
  actionText: string;
  actionTextBn?: string;
  target: string;
  targetBn?: string;
  timeAgo: string;
  timeAgoBn?: string;
}

export interface InstructorScheduleEventDto {
  id?: string;
  time: string;
  timeBn?: string;
  title: string;
  titleBn?: string;
  /** Prefer InstructorClassColorTheme; "mint" kept for legacy mock data (maps to jade). */
  theme: InstructorClassColorTheme | "mint";
}

export interface InstructorScheduleDayDto {
  id: string;
  dayNumber: number;
  dayName: string;
  dayNameBn?: string;
  /** Calendar month 1-12; defaults to November when omitted (legacy mock). */
  month?: number;
  /** Full year; defaults to 2026 when omitted (legacy mock). */
  year?: number;
  event?: InstructorScheduleEventDto;
}

export interface InstructorCoursePerformanceDto {
  id: string;
  title: string;
  titleBn?: string;
  completionPercent: number;
}

export interface InstructorDashboardOverviewDto {
  instructorName: string;
  metrics: InstructorMetricDto[];
  assignedCourses: InstructorAssignedCourseDto[];
  upcomingClasses: InstructorUpcomingClassDto[];
  studentActivities: InstructorStudentActivityDto[];
  scheduleDays: InstructorScheduleDayDto[];
  performance: InstructorCoursePerformanceDto[];
}

// ----------------------------------------------------
// Instructor Course Modules / Curriculum DTOs
// ----------------------------------------------------

export type InstructorModuleItemType =
  | "live_class"
  | "resources"
  | "assignment"
  | "quiz";

export type InstructorModuleItemAction =
  | "upload_record"
  | "share_link"
  | "upload";

export interface InstructorModuleItemDto {
  id: string;
  title: string;
  titleBn?: string;
  type: InstructorModuleItemType;
  badgeLabel: string;
  badgeLabelBn?: string;
  dateText: string;
  dateTextBn?: string;
  completed?: boolean;
  actionType: InstructorModuleItemAction;
  meetingUrl?: string;
  resourceFileUrl?: string;
}

export interface InstructorCourseModuleDto {
  id: string;
  number: string;
  title: string;
  titleBn?: string;
  classesCount: number;
  projectsCount: number;
  resourcesCount: number;
  quizCount?: number;
  items?: InstructorModuleItemDto[];
}

export interface InstructorCourseModulesPageDataDto {
  courseSlug: string;
  courseTitle: string;
  courseTitleBn?: string;
  modulesCount: number;
  classesCount: number;
  projectsCount: number;
  resourcesCount: number;
  modules: InstructorCourseModuleDto[];
}

// ----------------------------------------------------
// Instructor Create Final Quiz DTOs
// ----------------------------------------------------

export interface QuizOptionDto {
  id: string; // "A" | "B" | "C" | "D"
  letter: string;
  text: string;
}

export interface QuizQuestionDto {
  id: string;
  questionNumber: number;
  mark: number;
  questionText: string;
  options: QuizOptionDto[];
  correctOptionId: string; // e.g. "A"
}

export interface InstructorCreateQuizDataDto {
  courseSlug?: string;
  courseTitle?: string;
  quizTitle: string;
  totalMark: string;
  passingScore: string;
  timeLimit: string;
  questions: QuizQuestionDto[];
}

// ----------------------------------------------------
// Instructor Create / Manage Assignment DTOs
// ----------------------------------------------------

export interface AssignmentRequirementItemDto {
  id: string;
  text: string;
}

export interface AssignmentSubmissionStepDto {
  id: string;
  stepNumber: number;
  text: string;
}

export interface AssignmentReferenceFileDto {
  id: string;
  name: string;
  size: string;
  type?: string;
  uploadedAt?: string;
}

export interface InstructorCreateAssignmentDataDto {
  courseSlug?: string;
  courseTitle?: string;
  assignmentTitle: string;
  greeting: string;
  overview: string;
  expectationsHighlight: string;
  totalMarks: string;
  passingScore: string;
  dueDate: string;
  requirements: AssignmentRequirementItemDto[];
  submissionSteps: AssignmentSubmissionStepDto[];
  referenceFiles: AssignmentReferenceFileDto[];
}

// ----------------------------------------------------
// Instructor My Students Directory DTOs
// ----------------------------------------------------

export type InstructorStudentCourseType = "live" | "offline";

export type InstructorStudentStatusTone = "active" | "danger";

export interface InstructorStudentItemDto {
  id: string;
  name: string;
  nameBn?: string;
  email: string;
  phone?: string;
  courseId: string;
  courseTitle: string;
  courseTitleBn?: string;
  deliveryType: InstructorStudentCourseType;
  enrolledDate: string;
  enrolledDateBn?: string;
  progressPercent: number;
  attendancePercent: number;
  statusLabel: string;
  statusLabelBn?: string;
  statusTone: InstructorStudentStatusTone;
  completedLessons: number;
  totalLessons: number;
}

export interface InstructorStudentCourseOptionDto {
  id: string;
  label: string;
  labelBn?: string;
  classOptions?: {
    id: string;
    label: string;
    labelBn?: string;
  }[];
}

export interface InstructorStudentsPageDataDto {
  students: InstructorStudentItemDto[];
  courseOptions: InstructorStudentCourseOptionDto[];
}

// ----------------------------------------------------
// Instructor My Classes Calendar & Schedule DTOs
// ----------------------------------------------------

export type InstructorClassColorTheme =
  | "peach"
  | "lime"
  | "emerald"
  | "green"
  | "magenta"
  | "indigo"
  | "blue"
  | "teal"
  | "sand"
  | "jade";

export interface InstructorClassSessionDto {
  id: string;
  timeRange: string;
  timeRangeBn?: string;
  title: string;
  titleBn?: string;
  courseTitle: string;
  courseTitleBn?: string;
  deliveryType: InstructorStudentCourseType;
  theme: InstructorClassColorTheme;
  meetingLink?: string;
  roomOrBatch?: string;
  roomOrBatchBn?: string;
}

export interface InstructorClassDayColumnDto {
  id: string;
  dayLabel: string;
  dayLabelBn?: string;
  sessions: InstructorClassSessionDto[];
}

export interface InstructorClassesPeriodDto {
  id: string;
  monthLabel: string;
  monthLabelBn?: string;
  days: InstructorClassDayColumnDto[];
}

export interface InstructorClassesPageDataDto {
  periods: InstructorClassesPeriodDto[];
  courseOptions: InstructorStudentCourseOptionDto[];
}

// ----------------------------------------------------
// Instructor Exams & Assessments DTOs
// ----------------------------------------------------

export type InstructorExamMetricIcon =
  | "ClipboardCheck"
  | "CheckCircle2"
  | "Clock"
  | "FileCheck2";

export type InstructorAssessmentStatus = "evaluated" | "pending";

export interface InstructorExamMetricDto {
  id: string;
  label: string;
  labelBn?: string;
  value: number;
  periodLabel: string;
  periodLabelBn?: string;
  iconName: InstructorExamMetricIcon;
}

export interface InstructorExamCourseOptionDto {
  id: string;
  slug?: string;
  label: string;
  labelBn?: string;
}

export interface InstructorAssessmentSubmissionDto {
  id: string;
  studentName: string;
  studentNameBn?: string;
  studentEmail: string;
  assessmentTitle: string;
  assessmentTitleBn?: string;
  assessmentType: "quiz" | "assignment";
  courseId: string;
  courseTitle: string;
  courseTitleBn?: string;
  moduleLabel: string;
  moduleLabelBn?: string;
  obtainedMarks?: number;
  totalMarks: number;
  submittedDate: string;
  submittedDateBn?: string;
  status: InstructorAssessmentStatus;
  feedback?: string;
  feedbackBn?: string;
  submissionUrl?: string;
}

export interface InstructorExamsPageDataDto {
  metrics: InstructorExamMetricDto[];
  courseOptions: InstructorExamCourseOptionDto[];
  submissions: InstructorAssessmentSubmissionDto[];
}

// ----------------------------------------------------
// Instructor Resources DTOs
// ----------------------------------------------------

export interface InstructorResourcesPageDataDto {
  resources: StudentResourceDto[];
}

// ----------------------------------------------------
// Instructor Community DTOs
// ----------------------------------------------------

export interface InstructorCommunityPageDataDto {
  posts: StudentCommunityPostDto[];
}

// ----------------------------------------------------
// Instructor Affiliate & Promo DTOs
// ----------------------------------------------------

export type InstructorPromoStatusTone = "active" | "inactive";

export interface InstructorAffiliateStatDto {
  id: string;
  label: string;
  labelBn?: string;
  value: string;
  valueBn?: string;
}

export interface InstructorAffiliateUsageItemDto {
  id: string;
  studentName: string;
  studentNameBn?: string;
  courseTitle: string;
  courseTitleBn?: string;
  orderAmount: string;
  orderAmountBn?: string;
  studentDiscount: string;
  studentDiscountBn?: string;
  purchaseDate: string;
  purchaseDateBn?: string;
}

export interface InstructorAffiliatePromoDto {
  statusTone: InstructorPromoStatusTone;
  statusLabel: string;
  statusLabelBn?: string;
  code: string;
  discountPercent: number;
  shareUrl: string;
  stats: InstructorAffiliateStatDto[];
}

export interface InstructorAffiliatePageDataDto {
  promo: InstructorAffiliatePromoDto;
  usageHistory: InstructorAffiliateUsageItemDto[];
}

// ----------------------------------------------------
// Instructor Earnings DTOs
// ----------------------------------------------------

export type InstructorEarningMetricIcon =
  | "Wallet"
  | "Clock"
  | "CircleCheck"
  | "Share2";

export type InstructorPaymentStatusTone = "approved" | "pending" | "rejected";

export interface InstructorEarningMetricDto {
  id: string;
  label: string;
  labelBn?: string;
  value: string;
  valueBn?: string;
  iconName: InstructorEarningMetricIcon;
}

export interface InstructorCourseEarningBarDto {
  id: string;
  label: string;
  labelBn?: string;
  amountLabel: string;
  amountLabelBn?: string;
  /** Absolute amount used to scale bar height relative to peers */
  amountValue: number;
}

export interface InstructorEarningsPeriodOptionDto {
  id: string;
  label: string;
  labelBn?: string;
  periodCaption: string;
  periodCaptionBn?: string;
  bars: InstructorCourseEarningBarDto[];
}

export interface InstructorNextPayoutDto {
  statusLabel: string;
  statusLabelBn?: string;
  estimatedAmount: string;
  estimatedAmountBn?: string;
  expectedBy: string;
  expectedByBn?: string;
  /** 0–100 progress toward payout date */
  progressPercent: number;
}

export interface InstructorPaymentHistoryItemDto {
  id: string;
  date: string;
  dateBn?: string;
  type: string;
  typeBn?: string;
  accountType: string;
  accountTypeBn?: string;
  accountNumber: string;
  amount: string;
  amountBn?: string;
  statusLabel: string;
  statusLabelBn?: string;
  statusTone: InstructorPaymentStatusTone;
}

export interface InstructorEarningsPageDataDto {
  metrics: InstructorEarningMetricDto[];
  chartPeriods: InstructorEarningsPeriodOptionDto[];
  nextPayout: InstructorNextPayoutDto;
  paymentHistory: InstructorPaymentHistoryItemDto[];
}


