import type { InstructorCreateAssignmentDataDto } from "../types";

export const MOCK_INSTRUCTOR_ASSIGNMENT_DATA: InstructorCreateAssignmentDataDto = {
  courseSlug: "complete-digital-marketing-masterclass-b25",
  courseTitle: "Complete Digital Marketing Masterclass",
  assignmentTitle: "Capstone Project",
  greeting: "Hello Developers & Marketers,",
  overview:
    "This capstone project evaluates your end-to-end digital marketing expertise. You are required to build a full-funnel digital marketing strategy including Google Search, Display, Meta Ads, Conversion Tracking via Google Tag Manager, and an Analytics performance dashboard.",
  expectationsHighlight:
    "Present a production-ready marketing playbook for a real or simulated business venture. Showcase clear ROI calculations, tracking architecture, and compelling creative angles.",
  totalMarks: "100",
  passingScore: "50",
  dueDate: "15 February, 2027",
  requirements: [
    {
      id: "req-1",
      text: "Comprehensive Strategy Pitch Deck (.pdf, minimum 12 slides).",
    },
    {
      id: "req-2",
      text: "GTM Container JSON export or screenshot verification of event tracking tags.",
    },
    {
      id: "req-3",
      text: "Multi-channel budget allocation matrix with projected ROAS and CAC metrics.",
    },
    {
      id: "req-4",
      text: "Loom/Video Walkthrough link (optional 3-5 min explaining your decision framework).",
    },
  ],
  submissionSteps: [
    {
      id: "step-1",
      stepNumber: 1,
      text: "Export your pitch deck to PDF format.",
    },
    {
      id: "step-2",
      stepNumber: 2,
      text: "Store all supporting files in Google Drive or GitHub repo.",
    },
    {
      id: "step-3",
      stepNumber: 3,
      text: "Set access permissions to 'Anyone with the link can view'.",
    },
    {
      id: "step-4",
      stepNumber: 4,
      text: "Submit the public link along with executive summary notes.",
    },
  ],
  referenceFiles: [
    {
      id: "file-1",
      name: "Capstone_Project_Strategy_Template.pdf",
      size: "2.4 MB",
      type: "application/pdf",
      uploadedAt: "Today, 10:30 AM",
    },
    {
      id: "file-2",
      name: "GTM_Container_Starter_Export.json",
      size: "340 KB",
      type: "application/json",
      uploadedAt: "Today, 10:32 AM",
    },
    {
      id: "file-3",
      name: "Budget_Allocation_Matrix_v2.xlsx",
      size: "1.1 MB",
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      uploadedAt: "Today, 10:35 AM",
    },
  ],
};
