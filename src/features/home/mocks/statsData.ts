import type { StatItemDto } from "../types";

export const MOCK_STATS_ITEMS: StatItemDto[] = [
  {
    id: "students",
    itemKey: "students",
    fallbackValue: "38,000+",
    fallbackLabel: "Students Trained",
    fallbackDescription: "Enrolled in top IT & skill-focused courses",
  },
  {
    id: "mentors",
    itemKey: "mentors",
    fallbackValue: "120+",
    fallbackLabel: "Industry Mentors",
    fallbackDescription: "Learn directly from expert tech professionals",
  },
  {
    id: "placement",
    itemKey: "placement",
    fallbackValue: "92%",
    fallbackLabel: "Placement Support Rate",
    fallbackDescription: "Students placed in top companies & freelancing",
  },
  {
    id: "programs",
    itemKey: "programs",
    fallbackValue: "18",
    fallbackLabel: "Career-Ready Programs",
    fallbackDescription: "Specialized courses designed for modern job market",
  },
];
