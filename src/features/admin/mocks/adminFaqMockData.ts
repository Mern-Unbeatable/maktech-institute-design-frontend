import type { AdminFaqCategoryId, AdminFaqManagementDto } from "../types";

/** FAQ category tabs, in design order. */
export const ADMIN_FAQ_CATEGORY_IDS: readonly AdminFaqCategoryId[] = [
  "generalQuestions",
  "courseEnrollment",
  "liveCourse",
  "preRecordCourses",
  "freeCourses",
  "paymentsRefunds",
  "certificates",
];

/** Mock data transcribed from the "FAQ" design: every category starts empty. */
export const ADMIN_FAQ_MOCK_DATA: AdminFaqManagementDto = {
  itemsByCategory: {
    generalQuestions: [],
    courseEnrollment: [],
    liveCourse: [],
    preRecordCourses: [],
    freeCourses: [],
    paymentsRefunds: [],
    certificates: [],
  },
};