import type { InstructorCreateQuizDataDto } from "../types";

export const MOCK_INSTRUCTOR_QUIZ_DATA: InstructorCreateQuizDataDto = {
  courseSlug: "complete-digital-marketing-masterclass-b25",
  courseTitle: "Complete Digital Marketing Masterclass",
  quizTitle: "",
  totalMark: "",
  passingScore: "",
  timeLimit: "",
  questions: [
    {
      id: "q-1",
      questionNumber: 1,
      mark: 1,
      questionText: "",
      options: [
        { id: "A", letter: "A", text: "" },
        { id: "B", letter: "B", text: "" },
        { id: "C", letter: "C", text: "" },
        { id: "D", letter: "D", text: "" },
      ],
      correctOptionId: "A",
    },
  ],
};
