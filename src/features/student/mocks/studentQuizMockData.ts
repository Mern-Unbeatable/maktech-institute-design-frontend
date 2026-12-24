import type { StudentQuizDto } from "../types";

export const MOCK_STUDENT_QUIZ: StudentQuizDto = {
  id: "quiz-test-1",
  title: "Quiz test 1",
  courseTitle: "Complete Digital Marketing Masterclass",
  moduleTitle: "Google Ads Foundation & AI Integration",
  totalQuestions: 5,
  questions: [
    {
      id: "q-1",
      number: 1,
      question: "What is the primary goal of Digital Marketing?",
      userSelectedOptionId: "q1-opt-1",
      options: [
        {
          id: "q1-opt-1",
          number: 1,
          text: "To increase brand awareness and sales",
          isCorrect: true,
        },
        {
          id: "q1-opt-2",
          number: 2,
          text: "To reduce product quality",
          isCorrect: false,
        },
        {
          id: "q1-opt-3",
          number: 3,
          text: "To stop online communication",
          isCorrect: false,
        },
        {
          id: "q1-opt-4",
          number: 4,
          text: "To increase production costs",
          isCorrect: false,
        },
      ],
    },
    {
      id: "q-2",
      number: 2,
      question:
        "To comprehend and empathize with another person’s context, feelings, objectives and motives is known as?",
      userSelectedOptionId: "q2-opt-4",
      options: [
        {
          id: "q2-opt-1",
          number: 1,
          text: "Instagram",
          isCorrect: false,
        },
        {
          id: "q2-opt-2",
          number: 2,
          text: "Google Ads",
          isCorrect: true,
        },
        {
          id: "q2-opt-3",
          number: 3,
          text: "Pinterest",
          isCorrect: false,
        },
        {
          id: "q2-opt-4",
          number: 4,
          text: "Snapchat",
          isCorrect: false,
        },
      ],
    },
    {
      id: "q-3",
      number: 3,
      question:
        "Which metric is used to evaluate the cost-effectiveness of pay-per-click advertising campaigns?",
      options: [
        {
          id: "q3-opt-1",
          number: 1,
          text: "Return on Ad Spend (ROAS)",
          isCorrect: true,
        },
        {
          id: "q3-opt-2",
          number: 2,
          text: "Page View Frequency",
          isCorrect: false,
        },
        {
          id: "q3-opt-3",
          number: 3,
          text: "Server Downtime",
          isCorrect: false,
        },
        {
          id: "q3-opt-4",
          number: 4,
          text: "Hardware Cost",
          isCorrect: false,
        },
      ],
    },
    {
      id: "q-4",
      number: 4,
      question: "What does SEO stand for in modern web marketing?",
      options: [
        {
          id: "q4-opt-1",
          number: 1,
          text: "System Engine Operator",
          isCorrect: false,
        },
        {
          id: "q4-opt-2",
          number: 2,
          text: "Search Engine Optimization",
          isCorrect: true,
        },
        {
          id: "q4-opt-3",
          number: 3,
          text: "Social Email Operations",
          isCorrect: false,
        },
        {
          id: "q4-opt-4",
          number: 4,
          text: "Server Engagement Overview",
          isCorrect: false,
        },
      ],
    },
    {
      id: "q-5",
      number: 5,
      question:
        "Which campaign structure component holds the actual keywords and responsive search ads in Google Ads?",
      options: [
        {
          id: "q5-opt-1",
          number: 1,
          text: "Ad Group",
          isCorrect: true,
        },
        {
          id: "q5-opt-2",
          number: 2,
          text: "Billing Account",
          isCorrect: false,
        },
        {
          id: "q5-opt-3",
          number: 3,
          text: "Merchant Center",
          isCorrect: false,
        },
        {
          id: "q5-opt-4",
          number: 4,
          text: "DNS Record",
          isCorrect: false,
        },
      ],
    },
  ],
};

