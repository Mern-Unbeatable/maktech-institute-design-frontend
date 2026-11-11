import type { StudentCommunityPostDto } from "../types";

export interface CommunityCategoryOption {
  id: string;
  nameKey: string;
  defaultName: string;
}

export const COMMUNITY_CATEGORIES: CommunityCategoryOption[] = [
  { id: "web-development", nameKey: "webDev", defaultName: "Web Development" },
  { id: "digital-marketing", nameKey: "digitalMarketing", defaultName: "Digital Marketing" },
  { id: "graphic-design", nameKey: "graphicDesign", defaultName: "Graphic Design & UI/UX" },
  { id: "seo-ads", nameKey: "seoAds", defaultName: "SEO & Google Ads" },
];

export const STUDENT_COMMUNITY_POSTS: StudentCommunityPostDto[] = [
  {
    id: "post-1",
    authorName: "Thomas Vermeulen",
    authorInitials: "TV",
    authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
    postType: "question",
    category: "web-development",
    content:
      "Sharing our internal summary of the revised EU environmental monitoring expectations for Grade A/B cleanrooms. It covers sampling frequency, action limits and the documentation trail that auditors asked us for last quarter.",
    createdAt: "2 hours ago",
    attachment: {
      fileName: "EM-Programme-Revision-2026.pdf",
      fileSize: "2.4 MB",
      filePages: "18 pages",
      fileType: "PDF",
      downloadUrl: "#",
    },
    reactionsCount: 87,
    commentsCount: 2,
    sharesCount: 21,
    isLiked: false,
    comments: [
      {
        id: "comm-1",
        authorName: "Marc Dubois",
        authorInitials: "MD",
        authorAvatarColor: "bg-[#FFEDD5] text-[#9A3412]",
        content:
          "We have 4 sets in our Lille warehouse. I can ship today with a delivery note — send me a message and I will confirm the reference.",
        createdAt: "1h",
        likesCount: 2,
        isLiked: false,
        replies: [
          {
            id: "rep-1",
            authorName: "Thomas Vermeulen",
            authorInitials: "TV",
            authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
            content:
              "That would be fantastic Marc! Sent you a direct message with the part reference.",
            createdAt: "45m",
            likesCount: 1,
            isLiked: false,
          },
        ],
      },
      {
        id: "comm-2",
        authorName: "Sofia Rinaldi",
        authorInitials: "SR",
        authorAvatarColor: "bg-[#FCE7F3] text-[#9D174D]",
        content:
          "Also worth checking the seal wash configuration — we had premature wear on the same pump before adjusting it.",
        createdAt: "35m",
        likesCount: 1,
        isLiked: false,
      },
    ],
  },
  {
    id: "post-2",
    authorName: "Thomas Vermeulen",
    authorInitials: "TV",
    authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
    postType: "post",
    category: "web-development",
    content:
      "Does anyone have Agilent 1260 Infinity II quaternary pump seals (part 5067–5726) available in stock? Our supplier quotes a 6–week lead time and we have an accreditation audit in three weeks. Happy to arrange a direct exchange.",
    createdAt: "5 hours ago",
    attachment: {
      fileName: "EM-Programme-Revision-2026.pdf",
      fileSize: "2.4 MB",
      filePages: "18 pages",
      fileType: "PDF",
      downloadUrl: "#",
    },
    reactionsCount: 24,
    commentsCount: 2,
    sharesCount: 3,
    isLiked: false,
    comments: [
      {
        id: "comm-2-1",
        authorName: "Marc Dubois",
        authorInitials: "MD",
        authorAvatarColor: "bg-[#FFEDD5] text-[#9A3412]",
        content:
          "We have 4 sets in our Lille warehouse. I can ship today with a delivery note — send me a message and I will confirm the reference.",
        createdAt: "1h",
        likesCount: 2,
        isLiked: false,
      },
      {
        id: "comm-2-2",
        authorName: "Sofia Rinaldi",
        authorInitials: "SR",
        authorAvatarColor: "bg-[#FCE7F3] text-[#9D174D]",
        content:
          "Also worth checking the seal wash configuration — we had premature wear on the same pump before adjusting it.",
        createdAt: "35m",
        likesCount: 1,
        isLiked: false,
      },
    ],
  },
  {
    id: "post-3",
    authorName: "Thomas Vermeulen",
    authorInitials: "TV",
    authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
    postType: "post",
    category: "web-development",
    content:
      "Does anyone have Agilent 1260 Infinity II quaternary pump seals (part 5067–5726) available in stock? Our supplier quotes a 6–week lead time and we have an accreditation audit in three weeks. Happy to arrange a direct exchange.",
    createdAt: "1 day ago",
    attachment: {
      fileName: "EM-Programme-Revision-2026.pdf",
      fileSize: "2.4 MB",
      filePages: "18 pages",
      fileType: "PDF",
      downloadUrl: "#",
    },
    reactionsCount: 24,
    commentsCount: 0,
    sharesCount: 3,
    isLiked: false,
    comments: [],
  },
  {
    id: "post-4",
    authorName: "Tanvir Ahmed",
    authorInitials: "TA",
    authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
    postType: "post",
    category: "web-development",
    content:
      "Successfully finalized my Capstone Project for Next.js 16 Full-Stack Web Development! Built with React 19, TypeScript strict mode, and Tailwind v4. Live deployment URL is shared in the attached summary report.",
    createdAt: "1 day ago",
    isCurrentUser: true,
    attachment: {
      fileName: "MakTech-Capstone-Project-Report.pdf",
      fileSize: "1.8 MB",
      filePages: "12 pages",
      fileType: "PDF",
      downloadUrl: "#",
    },
    reactionsCount: 38,
    commentsCount: 1,
    sharesCount: 5,
    isLiked: true,
    comments: [
      {
        id: "comm-4-1",
        authorName: "Thomas Vermeulen",
        authorInitials: "TV",
        authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
        content: "Outstanding job Tanvir! Clean component architecture and great attention to detail.",
        createdAt: "2h",
        likesCount: 3,
        isLiked: true,
      },
    ],
  },
  {
    id: "post-5",
    authorName: "Tanvir Ahmed",
    authorInitials: "TA",
    authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
    postType: "question",
    category: "web-development",
    content:
      "Has anyone configured internationalized routing with Next.js 16 App Router using Turbopack? Would love suggestions on how to best cache static params for localized dynamic routes.",
    createdAt: "2 days ago",
    isCurrentUser: true,
    reactionsCount: 15,
    commentsCount: 0,
    sharesCount: 1,
    isLiked: false,
    comments: [],
  },
  {
    id: "post-6",
    authorName: "Thomas Vermeulen",
    authorInitials: "TV",
    authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
    postType: "update",
    category: "web-development",
    content:
      "Sharing our internal summary of the revised EU environmental monitoring expectations for Grade A/B cleanrooms. It covers sampling frequency, action limits and the documentation trail that auditors asked us for last quarter.",
    createdAt: "3 days ago",
    attachment: {
      fileName: "EM-Programme-Revision-2026.pdf",
      fileSize: "2.4 MB",
      filePages: "18 pages",
      fileType: "PDF",
      downloadUrl: "#",
    },
    reactionsCount: 24,
    commentsCount: 0,
    sharesCount: 3,
    isLiked: false,
    comments: [],
  },
];
