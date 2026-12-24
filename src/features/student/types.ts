import type {
  NotificationFeedCategory,
  NotificationFeedItem,
} from "@/components/common/NotificationsListView";

export type LearningItemType =
  | "live_class"
  | "recording"
  | "resources"
  | "text_instruction"
  | "assignment"
  | "quiz";

export type LearningActionType =
  | "recording"
  | "resources_actions"
  | "view_instructions"
  | "submit"
  | "join_live"
  | "start_quiz";

export interface StudentLearningItemDto {
  id: string;
  title: string;
  titleBn?: string;
  type: LearningItemType;
  badgeLabelKey: "liveClass" | "resources" | "textInstructions" | "assignment" | "quiz";
  dateText: string;
  completed: boolean;
  actionType: LearningActionType;
  actionLabelKey?: "classRecording" | "joinClass" | "submit" | "startNow";
  resourceViewUrl?: string;
  resourceDownloadUrl?: string;
  meetingUrl?: string;
  /** Class lesson this resource belongs to. */
  classId?: string;
  videoUrl?: string;
  videoPoster?: string;
  duration?: string;
  moduleTitle?: string;
  moduleNumber?: string;
  description?: string;
  descriptionBn?: string;
  // Assignment & Text Instructions fields
  instructionsGreeting?: string;
  instructionsOverview?: string;
  instructionsOverviewBn?: string;
  instructionsExpectations?: string;
  instructionsRequirements?: string[];
  instructionsRequirementsBn?: string[];
  instructionsSubmissionSteps?: string[];
  assignmentBrief?: string;
  assignmentDeliverables?: string[];
  assignmentDueDate?: string;
  assignmentPoints?: number;
  evaluationScore?: number;
  evaluationMaxScore?: number;
  evaluationStatus?: "evaluated" | "pending" | "not_submitted";
  evaluationFeedback?: string;
  evaluationCriteriaBreakdown?: { name: string; score: number; max: number }[];
}

export interface StudentCourseModuleDto {
  id: string;
  number: string;
  title: string;
  titleBn?: string;
  classesCount: number;
  projectsCount: number;
  resourcesCount: number;
  quizCount?: number;
  items?: StudentLearningItemDto[];
}

export interface StudentCourseLearningDetailsDto {
  slug: string;
  courseTitle: string;
  courseTitleBn?: string;
  instructorName?: string;
  instructorProfession?: string;
  instructorProfessionBn?: string;
  bookmarkedLessonIds?: string[];
  modulesCount: number;
  classesCount: number;
  projectsCount: number;
  resourcesCount: number;
  modules: StudentCourseModuleDto[];
}

export interface QuizOptionDto {
  id: string;
  number: number;
  text: string;
  textBn?: string;
  isCorrect?: boolean;
}

export interface QuizQuestionDto {
  id: string;
  number: number;
  question: string;
  questionBn?: string;
  options: QuizOptionDto[];
  userSelectedOptionId?: string;
  explanation?: string;
}

export interface StudentQuizDto {
  id: string;
  title: string;
  titleBn?: string;
  courseTitle?: string;
  courseTitleBn?: string;
  moduleTitle?: string;
  totalQuestions: number;
  submitted?: boolean;
  questions: QuizQuestionDto[];
}

export type ResourceFormat = "PDF" | "ZIP" | "FIG" | "DOC" | "XLS";

export interface StudentResourceDto {
  id: string;
  title: string;
  courseName: string;
  courseSlug: string;
  moduleAndLesson: string;
  fileSize: string;
  uploadedDate: string;
  format: ResourceFormat;
  downloadUrl?: string;
  previewUrl?: string;
}

export interface StudentCertificateDto {
  id: string;
  certificateId: string;
  courseTitle: string;
  courseSlug: string;
  studentName: string;
  issueDate: string;
  issueDateShort: string;
  leadInstructor: string;
  instructorRole?: string;
  status: "verified" | "pending";
  credentialUrl?: string;
  pdfDownloadUrl?: string;
}

export type CommunityPostType = "question" | "post" | "update";

export interface CommunityAttachmentDto {
  fileName: string;
  fileSize: string;
  filePages?: string;
  fileType: string;
  downloadUrl?: string;
}

export interface CommunityCommentReplyDto {
  id: string;
  authorName: string;
  authorInitials: string;
  authorAvatarColor?: string;
  content: string;
  createdAt: string;
  likesCount?: number;
  isLiked?: boolean;
}

export interface CommunityCommentDto {
  id: string;
  authorName: string;
  authorInitials: string;
  authorAvatarColor?: string;
  content: string;
  createdAt: string;
  likesCount?: number;
  isLiked?: boolean;
  replies?: CommunityCommentReplyDto[];
}

export interface StudentCommunityPostDto {
  id: string;
  authorName: string;
  authorInitials: string;
  authorAvatarColor?: string;
  postType: CommunityPostType;
  category: string;
  content: string;
  createdAt: string;
  isCurrentUser?: boolean;
  attachment?: CommunityAttachmentDto;
  reactionsCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked?: boolean;
  comments?: CommunityCommentDto[];
}

/** @deprecated Prefer `NotificationFeedCategory`. */
export type StudentNotificationCategory = NotificationFeedCategory;

/** @deprecated Prefer `NotificationFeedItem`. */
export type StudentNotificationDto = NotificationFeedItem;

export interface StudentProfileDto {
  fullName: string;
  email: string;
  phoneNumber: string;
  registrationDate: string;
  registrationDateBn: string;
}






