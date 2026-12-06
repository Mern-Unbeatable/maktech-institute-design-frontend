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
  type: LearningItemType;
  badgeLabelKey: "liveClass" | "resources" | "textInstructions" | "assignment" | "quiz";
  dateText: string;
  completed: boolean;
  actionType: LearningActionType;
  actionLabelKey?: "classRecording" | "joinClass" | "submit" | "startNow";
  resourceViewUrl?: string;
  resourceDownloadUrl?: string;
  videoUrl?: string;
  videoPoster?: string;
  duration?: string;
  moduleTitle?: string;
  moduleNumber?: string;
  description?: string;
  // Assignment & Text Instructions fields
  instructionsGreeting?: string;
  instructionsOverview?: string;
  instructionsExpectations?: string;
  instructionsRequirements?: string[];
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
  classesCount: number;
  projectsCount: number;
  resourcesCount: number;
  quizCount?: number;
  items?: StudentLearningItemDto[];
}

export interface StudentCourseLearningDetailsDto {
  slug: string;
  courseTitle: string;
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
  isCorrect?: boolean;
}

export interface QuizQuestionDto {
  id: string;
  number: number;
  question: string;
  options: QuizOptionDto[];
  userSelectedOptionId?: string;
  explanation?: string;
}

export interface StudentQuizDto {
  id: string;
  title: string;
  courseTitle?: string;
  moduleTitle?: string;
  totalQuestions: number;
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

export type StudentNotificationCategory =
  | "live_classes"
  | "recorded_videos"
  | "resources"
  | "tests_exams"
  | "community";

export interface StudentNotificationDto {
  id: string;
  category: StudentNotificationCategory;
  categoryLabel: string;
  categoryLabelBn: string;
  message: string;
  messageBn: string;
  timestamp: string;
  timestampBn: string;
  isRead: boolean;
  actionLabel: string;
  actionLabelBn: string;
  actionHref: string;
}

export interface StudentProfileDto {
  fullName: string;
  email: string;
  phoneNumber: string;
  registrationDate: string;
  registrationDateBn: string;
}






