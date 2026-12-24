export interface LeaderboardStudentDto {
  rank: number;
  name: string;
  nameBn: string;
  initials: string;
  avatarBgColor?: string;
  avatarTextColor?: string;
  completedCoursesCount: number;
  testPerformancePercentage: number;
  isCurrentUser?: boolean;
}

export interface StudentProgressCourseMetricsDto {
  averageScorePercentage: number;
  completedLessonsCount: number;
  remainingLessonsCount: number;
  testsCompletedCount: number;
  timeSpentText: string;
  timeSpentTextBn: string;
  leaderboard: LeaderboardStudentDto[];
}

export const MOCK_STUDENT_PROGRESS_DATA: Record<
  string,
  StudentProgressCourseMetricsDto
> = {
  all: {
    averageScorePercentage: 87,
    completedLessonsCount: 67,
    remainingLessonsCount: 29,
    testsCompletedCount: 8,
    timeSpentText: "6m 42s",
    timeSpentTextBn: "৬মি ৪২সে",
    leaderboard: [
      {
        rank: 1,
        name: "Maliha Tasnim",
        nameBn: "মালিহা তাসনিম",
        initials: "MT",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 6,
        testPerformancePercentage: 94,
      },
      {
        rank: 2,
        name: "Rafi Ahmed",
        nameBn: "রাফি আহমেদ",
        initials: "RA",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 5,
        testPerformancePercentage: 91,
      },
      {
        rank: 3,
        name: "Ayesha Rahman",
        nameBn: "আয়েশা রহমান",
        initials: "AR",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 88,
        isCurrentUser: true,
      },
      {
        rank: 4,
        name: "Nafis Kabir",
        nameBn: "নাফিস কবির",
        initials: "NK",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 84,
      },
      {
        rank: 5,
        name: "Sara Hossain",
        nameBn: "সারা হোসেন",
        initials: "SH",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 3,
        testPerformancePercentage: 82,
      },
    ],
  },
  "full-stack-web-development": {
    averageScorePercentage: 92,
    completedLessonsCount: 34,
    remainingLessonsCount: 12,
    testsCompletedCount: 4,
    timeSpentText: "4m 15s",
    timeSpentTextBn: "৪মি ১৫সে",
    leaderboard: [
      {
        rank: 1,
        name: "Maliha Tasnim",
        nameBn: "মালিহা তাসনিম",
        initials: "MT",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 6,
        testPerformancePercentage: 96,
      },
      {
        rank: 2,
        name: "Ayesha Rahman",
        nameBn: "আয়েশা রহমান",
        initials: "AR",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 92,
        isCurrentUser: true,
      },
      {
        rank: 3,
        name: "Rafi Ahmed",
        nameBn: "রাফি আহমেদ",
        initials: "RA",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 5,
        testPerformancePercentage: 89,
      },
      {
        rank: 4,
        name: "Nafis Kabir",
        nameBn: "নাফিস কবির",
        initials: "NK",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 85,
      },
      {
        rank: 5,
        name: "Sara Hossain",
        nameBn: "সারা হোসেন",
        initials: "SH",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 3,
        testPerformancePercentage: 80,
      },
    ],
  },
  "digital-marketing-mastery": {
    averageScorePercentage: 85,
    completedLessonsCount: 20,
    remainingLessonsCount: 10,
    testsCompletedCount: 2,
    timeSpentText: "2m 10s",
    timeSpentTextBn: "২মি ১০সে",
    leaderboard: [
      {
        rank: 1,
        name: "Rafi Ahmed",
        nameBn: "রাফি আহমেদ",
        initials: "RA",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 5,
        testPerformancePercentage: 93,
      },
      {
        rank: 2,
        name: "Maliha Tasnim",
        nameBn: "মালিহা তাসনিম",
        initials: "MT",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 6,
        testPerformancePercentage: 90,
      },
      {
        rank: 3,
        name: "Ayesha Rahman",
        nameBn: "আয়েশা রহমান",
        initials: "AR",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 85,
        isCurrentUser: true,
      },
      {
        rank: 4,
        name: "Sara Hossain",
        nameBn: "সারা হোসেন",
        initials: "SH",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 3,
        testPerformancePercentage: 82,
      },
      {
        rank: 5,
        name: "Nafis Kabir",
        nameBn: "নাফিস কবির",
        initials: "NK",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 78,
      },
    ],
  },
  "graphic-design-ui-ux": {
    averageScorePercentage: 89,
    completedLessonsCount: 13,
    remainingLessonsCount: 7,
    testsCompletedCount: 2,
    timeSpentText: "1m 17s",
    timeSpentTextBn: "১মি ১৭সে",
    leaderboard: [
      {
        rank: 1,
        name: "Sara Hossain",
        nameBn: "সারা হোসেন",
        initials: "SH",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 3,
        testPerformancePercentage: 95,
      },
      {
        rank: 2,
        name: "Ayesha Rahman",
        nameBn: "আয়েশা রহমান",
        initials: "AR",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 89,
        isCurrentUser: true,
      },
      {
        rank: 3,
        name: "Maliha Tasnim",
        nameBn: "মালিহা তাসনিম",
        initials: "MT",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 6,
        testPerformancePercentage: 88,
      },
      {
        rank: 4,
        name: "Rafi Ahmed",
        nameBn: "রাফি আহমেদ",
        initials: "RA",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 5,
        testPerformancePercentage: 84,
      },
      {
        rank: 5,
        name: "Nafis Kabir",
        nameBn: "নাফিস কবির",
        initials: "NK",
        avatarBgColor: "#FFE3D2",
        avatarTextColor: "#9D3A00",
        completedCoursesCount: 4,
        testPerformancePercentage: 81,
      },
    ],
  },
};

