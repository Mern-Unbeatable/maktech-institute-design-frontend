export type LearningItemType = "live_class" | "recording" | "resources" | "assignment" | "quiz";

export type LearningActionType =
  | "recording"
  | "resources_actions"
  | "submit"
  | "join_live"
  | "start_quiz";

export interface StudentLearningItemDto {
  id: string;
  title: string;
  type: LearningItemType;
  badgeLabelKey: "liveClass" | "resources" | "assignment" | "quiz";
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
  assignmentBrief?: string;
  assignmentDeliverables?: string[];
  assignmentDueDate?: string;
  assignmentPoints?: number;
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

