"use client";

import {
  ChevronDown,
  FileText,
  HelpCircle,
  ImageIcon,
  Loader2,
  MessageSquarePlus,
  Paperclip,
  PenSquare,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import { useAuth } from "@/features/auth/context/AuthContext";
import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { cn } from "@/lib/utils/cn";

import {
  COMMUNITY_CATEGORIES,
  COMMUNITY_FEED_PAGE_SIZE,
  STUDENT_COMMUNITY_POSTS,
} from "../mocks/studentCommunityMockData";
import type {
  CommunityAttachmentDto,
  CommunityPostType,
  StudentCommunityPostDto,
} from "../types";
import { CommunityFloatingActions } from "./CommunityFloatingActions";
import {
  StudentCommunityPostCard,
  type UpdatedCommunityPostData,
} from "./StudentCommunityPostCard";

type FilterTabKey = "all" | "myPost" | "myQuestions" | "updates";

export interface StudentCommunityViewProps {
  initialPosts?: StudentCommunityPostDto[];
  basePath?: string;
  fallbackRole?: "student" | "instructor";
  className?: string;
}

export function StudentCommunityView({
  initialPosts = STUDENT_COMMUNITY_POSTS,
  basePath = "/student/dashboard/community",
  fallbackRole = "student",
  className,
}: StudentCommunityViewProps) {
  const t = useTranslations("studentLearning.community");
  const { user } = useAuth();

  const fallbackAccount =
    fallbackRole === "instructor" ? DEMO_ACCOUNTS.instructor : DEMO_ACCOUNTS.student;
  const currentUser = user ?? fallbackAccount;
  const userInitials = useMemo(() => {
    const parts = (currentUser.name || "User").split(" ");
    if (parts.length >= 2) {
      return `${parts[0]?.charAt(0) ?? ""}${parts[1]?.charAt(0) ?? ""}`.toUpperCase();
    }
    return (currentUser.name || "US").slice(0, 2).toUpperCase();
  }, [currentUser.name]);

  const [selectedCategory, setSelectedCategory] = useState<string>("web-development");
  const [activeTab, setActiveTab] = useState<FilterTabKey>("all");
  const [posts, setPosts] = useState<StudentCommunityPostDto[]>(initialPosts);
  const [visibleCount, setVisibleCount] = useState<number>(COMMUNITY_FEED_PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  // In-place Composer State (No modal)
  const [postText, setPostText] = useState<string>("");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [inputError, setInputError] = useState<boolean>(false);

  const textInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const isLoadingMoreRef = useRef<boolean>(false);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      // Category filter: allow all or match selectedCategory
      const matchesCategory =
        !selectedCategory || post.category === selectedCategory || post.isCurrentUser;

      if (!matchesCategory) return false;

      if (activeTab === "all") return true;
      if (activeTab === "myPost") {
        return post.isCurrentUser === true && post.postType === "post";
      }
      if (activeTab === "myQuestions") {
        return post.postType === "question";
      }
      if (activeTab === "updates") {
        return post.postType === "update";
      }

      return true;
    });
  }, [posts, selectedCategory, activeTab]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;
  const filteredCountRef = useRef(filteredPosts.length);
  filteredCountRef.current = filteredPosts.length;

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(COMMUNITY_FEED_PAGE_SIZE);
    setIsLoadingMore(false);
    isLoadingMoreRef.current = false;
  }, [selectedCategory, activeTab]);

  // Infinite scroll against the document viewport (single page scrollbar)
  useEffect(() => {
    const node = loadMoreRef.current;
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || isLoadingMoreRef.current) return;

        isLoadingMoreRef.current = true;
        setIsLoadingMore(true);

        window.setTimeout(() => {
          setVisibleCount((prev) =>
            Math.min(prev + COMMUNITY_FEED_PAGE_SIZE, filteredCountRef.current),
          );
          setIsLoadingMore(false);
          isLoadingMoreRef.current = false;
        }, 850);
      },
      { root: null, rootMargin: "240px 0px", threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, visibleCount]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile(file);
      setInputError(false);
    }
  };

  const handleCreatePost = (type: CommunityPostType) => {
    const trimmed = postText.trim();
    if (!trimmed && !attachedFile) {
      setInputError(true);
      textInputRef.current?.focus();
      return;
    }

    let attachmentDto: CommunityAttachmentDto | undefined = undefined;
    if (attachedFile) {
      const isImg = attachedFile.type.startsWith("image/");
      const ext = attachedFile.name.split(".").pop()?.toUpperCase() || (isImg ? "IMG" : "PDF");
      attachmentDto = {
        fileName: attachedFile.name,
        fileSize:
          attachedFile.size > 1024 * 1024
            ? `${(attachedFile.size / (1024 * 1024)).toFixed(1)} MB`
            : `${(attachedFile.size / 1024).toFixed(0)} KB`,
        filePages: isImg ? "Image Preview" : "PDF Document",
        fileType: ext,
        downloadUrl: URL.createObjectURL(attachedFile),
      };
    }

    const newPost: StudentCommunityPostDto = {
      id: `post-created-${Date.now()}`,
      authorName: currentUser.name,
      authorInitials: userInitials,
      authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
      postType: type,
      category: selectedCategory,
      content: trimmed || (attachedFile ? attachedFile.name : ""),
      createdAt: "Just now",
      isCurrentUser: true,
      attachment: attachmentDto,
      reactionsCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: false,
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);
    setPostText("");
    setAttachedFile(null);
    setInputError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    // Switch tab if current tab hides the new post
    if (type === "question" && activeTab === "myPost") {
      setActiveTab("all");
    } else if (type === "post" && activeTab === "myQuestions") {
      setActiveTab("all");
    }
  };

  const handleEditPost = (postId: string, data: UpdatedCommunityPostData) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              content: data.content,
              postType: data.postType,
              attachment: data.attachment,
            }
          : p,
      ),
    );
  };

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  return (
    <div
      id="community-feed"
      className={cn("w-full max-w-full flex flex-col gap-4 sm:gap-6", className)}
    >
      {/* 1. Header Row (Matching exact dashboard typography standard) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {t("description")}
          </p>
        </div>

        {/* Category Dropdown Pill */}
        <div className="relative inline-flex items-center w-full md:w-auto shrink-0">
          <label htmlFor="community-category-select" className="sr-only">
            {t("categoryLabel")}
          </label>
          <div className="relative w-full md:min-w-[190px]">
            <select
              id="community-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full appearance-none bg-white rounded-[10px] border border-[#E8E6E2] pl-3.5 pr-8 py-2.5 text-xs sm:text-sm font-normal text-[#121212] font-plus-jakarta-sans shadow-2xs focus:border-[#FD640F] focus:outline-none focus:ring-1 focus:ring-[#FD640F] transition-all cursor-pointer"
            >
              {COMMUNITY_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {t(`categories.${cat.nameKey}` as never) || cat.defaultName}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#121212]" />
          </div>
        </div>
      </div>

      {/* 2. In-Place Create Post Card (Direct typing, file upload, no modal) */}
      <div className="w-full bg-white rounded-[12px] p-3.5 sm:p-4 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3 sm:gap-3.5">
        {/* Hidden File Input for PDF and Images */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,application/pdf"
          onChange={handleFileChange}
          className="hidden"
          id="community-file-uploader"
        />

        {/* Top: Avatar + Direct Text Input Surface */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="size-9 sm:size-10 rounded-full bg-[#DBEAFE] text-[#1E40AF] font-bold text-sm sm:text-base flex items-center justify-center shrink-0 select-none">
            {userInitials}
          </div>

          <div className="relative flex-1 flex items-center min-w-0">
            <input
              ref={textInputRef}
              type="text"
              value={postText}
              onChange={(e) => {
                setPostText(e.target.value);
                if (inputError) setInputError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleCreatePost("post");
                }
              }}
              placeholder={t("createPostPlaceholder")}
              className={cn(
                "w-full bg-[#F9FAFB] rounded-full pl-3.5 sm:pl-4 pr-10 py-2 sm:py-2.5 border text-xs sm:text-sm text-[#1F2937] placeholder:text-[#6B7280] font-inter focus:outline-none transition-all truncate",
                inputError
                  ? "border-red-400 focus:ring-1 focus:ring-red-400 bg-red-50/20"
                  : "border-[#E5E7EB] focus:border-[#FD640F] focus:ring-1 focus:ring-[#FD640F]",
              )}
            />

            {/* Quick Upload Icon inside input */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title={t("attachFile")}
              className="absolute right-2 p-1.5 rounded-full text-neutral-400 hover:text-[#FD640F] hover:bg-neutral-200/60 transition-colors cursor-pointer"
            >
              <Paperclip className="size-4" />
            </button>
          </div>
        </div>

        {/* Attached File Preview Badge (if file is selected) */}
        {attachedFile && (
          <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-[8px] p-2 sm:p-2.5 flex items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <div className="size-7 sm:size-8 rounded-[4px] bg-white border border-[#E5E7EB] flex items-center justify-center shrink-0">
                {attachedFile.type.startsWith("image/") ? (
                  <ImageIcon className="size-3.5 sm:size-4 text-[#8B5CF6]" />
                ) : (
                  <FileText className="size-3.5 sm:size-4 text-[#3B82F6]" />
                )}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-medium text-neutral-900 truncate">
                  {attachedFile.name}
                </span>
                <span className="text-[11px] text-neutral-500 whitespace-nowrap">
                  {attachedFile.type.startsWith("image/") ? "Image" : "PDF"} ·{" "}
                  {(attachedFile.size / 1024).toFixed(0)} KB
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setAttachedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
              title={t("removeAttachment")}
              className="p-1 rounded-md text-neutral-400 hover:text-red-500 hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        )}

        {/* Bottom Actions Row: Create Post & Ask a Question */}
        <div className="pt-0.5 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Create Post Button (creates as POST) */}
            <button
              type="button"
              onClick={() => handleCreatePost("post")}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[#4B5563] hover:text-neutral-900 hover:bg-neutral-50 transition-colors text-xs sm:text-sm font-inter font-medium cursor-pointer"
            >
              <PenSquare className="size-4 text-[#FD640F]" />
              <span>{t("createPostAction")}</span>
            </button>

            {/* Ask a Question Button (creates as QUESTION) */}
            <button
              type="button"
              onClick={() => handleCreatePost("question")}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[#4B5563] hover:text-neutral-900 hover:bg-neutral-50 transition-colors text-xs sm:text-sm font-inter font-medium cursor-pointer"
            >
              <HelpCircle className="size-4 text-[#F97316]" />
              <span>{t("askQuestionAction")}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Filter Pills Row (Horizontally scrollable on mobile without scrollbar) */}
      <div
        role="tablist"
        aria-label="Community post filters"
        className="w-full max-w-full overflow-x-auto scrollbar-none flex items-center gap-2 pb-1 pt-0.5 select-none -mx-1 px-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "all"}
          onClick={() => setActiveTab("all")}
          className={cn(
            "rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-all shrink-0 cursor-pointer",
            activeTab === "all"
              ? "bg-[#FD640F] text-white shadow-xs"
              : "bg-white border border-[#D1D5DB] text-[#374151] hover:bg-neutral-50",
          )}
        >
          {t("filters.all")}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "myPost"}
          onClick={() => setActiveTab("myPost")}
          className={cn(
            "rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-all shrink-0 cursor-pointer",
            activeTab === "myPost"
              ? "bg-[#FD640F] text-white shadow-xs"
              : "bg-white border border-[#D1D5DB] text-[#374151] hover:bg-neutral-50",
          )}
        >
          {t("filters.myPost")}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "myQuestions"}
          onClick={() => setActiveTab("myQuestions")}
          className={cn(
            "rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-all shrink-0 cursor-pointer",
            activeTab === "myQuestions"
              ? "bg-[#FD640F] text-white shadow-xs"
              : "bg-white border border-[#D1D5DB] text-[#374151] hover:bg-neutral-50",
          )}
        >
          {t("filters.myQuestions")}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "updates"}
          onClick={() => setActiveTab("updates")}
          className={cn(
            "rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-all shrink-0 cursor-pointer",
            activeTab === "updates"
              ? "bg-[#FD640F] text-white shadow-xs"
              : "bg-white border border-[#D1D5DB] text-[#374151] hover:bg-neutral-50",
          )}
        >
          {t("filters.updates")}
        </button>
      </div>

      {/* 4. Community Posts Feed (paginated infinite scroll) */}
      <div className="flex flex-col gap-3.5 sm:gap-4">
        {filteredPosts.length > 0 ? (
          <>
            {visiblePosts.map((post) => (
              <StudentCommunityPostCard
                key={post.id}
                post={post}
                basePath={basePath}
                onEdit={handleEditPost}
                onDelete={handleDeletePost}
              />
            ))}

            {/* Infinite-scroll sentinel + loading / end states */}
            <div
              ref={loadMoreRef}
              className="flex w-full flex-col items-center justify-center gap-2 py-3 sm:py-4"
              aria-live="polite"
            >
              {isLoadingMore ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-600 shadow-xs">
                  <Loader2 className="size-3.5 animate-spin text-[#FD640F]" aria-hidden="true" />
                  <span>{t("loadingMore")}</span>
                </div>
              ) : hasMore ? (
                <span className="sr-only">{t("loadingMore")}</span>
              ) : (
                <p className="font-plus-jakarta-sans text-xs text-neutral-400">
                  {t("endOfFeed")}
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="w-full bg-white rounded-[12px] p-6 sm:p-8 border border-neutral-200 text-center flex flex-col items-center justify-center gap-3">
            <div className="size-12 rounded-full bg-orange-50 text-brand-action flex items-center justify-center">
              <MessageSquarePlus className="size-6" />
            </div>
            <h3 className="font-manrope text-sm sm:text-base font-bold text-neutral-800">
              {t("emptyTitle")}
            </h3>
            <p className="font-plus-jakarta-sans text-xs text-neutral-500 max-w-md">
              {t("emptyDescription")}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("all");
              }}
              className="mt-1 bg-white border border-neutral-300 rounded-[8px] px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              {t("filters.all")}
            </button>
          </div>
        )}
      </div>

      {/* Infinite-scroll helper: scroll to top */}
      <CommunityFloatingActions />
    </div>
  );
}
export default StudentCommunityView;
