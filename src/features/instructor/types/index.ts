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
  time: string;
  timeBn?: string;
  title: string;
  titleBn?: string;
  theme: "peach" | "lime" | "mint";
}

export interface InstructorScheduleDayDto {
  id: string;
  dayNumber: number;
  dayName: string;
  dayNameBn?: string;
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


