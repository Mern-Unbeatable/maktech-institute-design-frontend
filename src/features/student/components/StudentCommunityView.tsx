"use client";

import { ChevronDown, HelpCircle, MessageSquarePlus, PenSquare, Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { useAuth } from "@/features/auth/context/AuthContext";
import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { cn } from "@/lib/utils/cn";

import {
  COMMUNITY_CATEGORIES,
  STUDENT_COMMUNITY_POSTS,
} from "../mocks/studentCommunityMockData";
import type { CommunityPostType, StudentCommunityPostDto } from "../types";
import { StudentCommunityPostCard } from "./StudentCommunityPostCard";

type FilterTabKey = "all" | "myPost" | "myQuestions" | "updates";

export interface StudentCommunityViewProps {
  className?: string;
}

export function StudentCommunityView({ className }: StudentCommunityViewProps) {
  const t = useTranslations("studentLearning.community");
  const { user } = useAuth();

  const currentUser = user ?? DEMO_ACCOUNTS.student;
  const userInitials = useMemo(() => {
    const parts = (currentUser.name || "Student User").split(" ");
    if (parts.length >= 2) {
      return `${parts[0]?.charAt(0) ?? ""}${parts[1]?.charAt(0) ?? ""}`.toUpperCase();
    }
    return (currentUser.name || "ST").slice(0, 2).toUpperCase();
  }, [currentUser.name]);

  const [selectedCategory, setSelectedCategory] = useState<string>("web-development");
  const [activeTab, setActiveTab] = useState<FilterTabKey>("all");
  const [posts, setPosts] = useState<StudentCommunityPostDto[]>(STUDENT_COMMUNITY_POSTS);

  // Modal Composer State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalType, setModalType] = useState<CommunityPostType>("post");
  const [newContent, setNewContent] = useState<string>("");
  const [newTopic, setNewTopic] = useState<string>("");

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

  const handleOpenComposer = (type: CommunityPostType) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const fullContent = newTopic.trim()
      ? `${newTopic.trim()}\n\n${newContent.trim()}`
      : newContent.trim();

    const newPost: StudentCommunityPostDto = {
      id: `post-created-${Date.now()}`,
      authorName: currentUser.name,
      authorInitials: userInitials,
      authorAvatarColor: "bg-[#DBEAFE] text-[#1E40AF]",
      postType: modalType,
      category: selectedCategory,
      content: fullContent,
      createdAt: "Just now",
      isCurrentUser: true,
      reactionsCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: false,
    };

    setPosts((prev) => [newPost, ...prev]);
    setNewContent("");
    setNewTopic("");
    setIsModalOpen(false);
    setActiveTab("all");
  };

  return (
    <div className={cn("w-full flex flex-col gap-5 sm:gap-6", className)}>
      {/* 1. Header Row (Matching exact dashboard typography standard) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {t("description")}
          </p>
        </div>

        {/* Category Dropdown Pill */}
        <div className="relative inline-flex items-center self-start md:self-auto shrink-0">
          <label htmlFor="community-category-select" className="sr-only">
            {t("categoryLabel")}
          </label>
          <div className="relative min-w-[190px]">
            <select
              id="community-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full appearance-none bg-white rounded-[10px] border border-[#E8E6E2] pl-3.5 pr-8 py-2.5 text-sm font-normal text-[#121212] font-plus-jakarta-sans shadow-2xs focus:border-[#FD640F] focus:outline-none focus:ring-1 focus:ring-[#FD640F] transition-all cursor-pointer"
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

      {/* 2. Create Post Card (Figma anatomy) */}
      <div className="w-full bg-white rounded-[12px] p-4 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
        {/* Top: Avatar + Rounded Input Surface */}
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-[#DBEAFE] text-[#1E40AF] font-bold text-base flex items-center justify-center shrink-0 select-none">
            {userInitials}
          </div>

          <button
            type="button"
            onClick={() => handleOpenComposer("post")}
            className="flex-1 bg-[#F9FAFB] rounded-full px-4 py-2.5 border border-[#E5E7EB] text-left text-sm text-[#6B7280] font-inter hover:bg-neutral-100 hover:text-neutral-900 transition-colors cursor-pointer flex items-center"
          >
            <span>{t("createPostPlaceholder")}</span>
          </button>
        </div>

        {/* Bottom Actions Row */}
        <div className="pt-1 flex items-center justify-between sm:justify-start sm:gap-6">
          <button
            type="button"
            onClick={() => handleOpenComposer("post")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] text-[#4B5563] hover:text-neutral-900 hover:bg-neutral-50 transition-colors text-sm font-inter font-medium"
          >
            <PenSquare className="size-4 text-[#FD640F]" />
            <span>{t("createPostAction")}</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenComposer("question")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] text-[#4B5563] hover:text-neutral-900 hover:bg-neutral-50 transition-colors text-sm font-inter font-medium"
          >
            <HelpCircle className="size-4 text-[#F97316]" />
            <span>{t("askQuestionAction")}</span>
          </button>
        </div>
      </div>

      {/* 3. Filter Pills Row (Horizontally scrollable on mobile without scrollbar) */}
      <div
        role="tablist"
        aria-label="Community post filters"
        className="w-full overflow-x-auto scrollbar-none flex items-center gap-2 pb-1 select-none"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "all"}
          onClick={() => setActiveTab("all")}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-all shrink-0",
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
            "rounded-full px-4 py-1.5 text-sm font-medium transition-all shrink-0",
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
            "rounded-full px-4 py-1.5 text-sm font-medium transition-all shrink-0",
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
            "rounded-full px-4 py-1.5 text-sm font-medium transition-all shrink-0",
            activeTab === "updates"
              ? "bg-[#FD640F] text-white shadow-xs"
              : "bg-white border border-[#D1D5DB] text-[#374151] hover:bg-neutral-50",
          )}
        >
          {t("filters.updates")}
        </button>
      </div>

      {/* 4. Community Posts Feed */}
      <div className="flex flex-col gap-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <StudentCommunityPostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="w-full bg-white rounded-[12px] p-8 border border-neutral-200 text-center flex flex-col items-center justify-center gap-3">
            <div className="size-12 rounded-full bg-orange-50 text-brand-action flex items-center justify-center">
              <MessageSquarePlus className="size-6" />
            </div>
            <h3 className="font-manrope text-base font-bold text-neutral-800">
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
              className="mt-1 bg-white border border-neutral-300 rounded-[8px] px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              {t("filters.all")}
            </button>
          </div>
        )}
      </div>

      {/* 5. Interactive Post Composer Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-lg bg-white rounded-[16px] shadow-2xl border border-neutral-200 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-[#FD640F]" />
                <h3 className="font-manrope text-base font-bold text-neutral-900">
                  {modalType === "question" ? t("askModalTitle") : t("createModalTitle")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handlePublishPost} className="p-5 flex flex-col gap-4">
              {/* Type Switcher */}
              <div className="flex items-center gap-2 bg-[#F9FAFB] p-1 rounded-[8px] border border-neutral-200/80">
                <button
                  type="button"
                  onClick={() => setModalType("post")}
                  className={cn(
                    "flex-1 py-1.5 rounded-[6px] text-xs font-semibold transition-all",
                    modalType === "post"
                      ? "bg-white text-neutral-900 shadow-xs"
                      : "text-neutral-500 hover:text-neutral-800",
                  )}
                >
                  {t("createPostAction")}
                </button>
                <button
                  type="button"
                  onClick={() => setModalType("question")}
                  className={cn(
                    "flex-1 py-1.5 rounded-[6px] text-xs font-semibold transition-all",
                    modalType === "question"
                      ? "bg-white text-neutral-900 shadow-xs"
                      : "text-neutral-500 hover:text-neutral-800",
                  )}
                >
                  {t("askQuestionAction")}
                </button>
                <button
                  type="button"
                  onClick={() => setModalType("update")}
                  className={cn(
                    "flex-1 py-1.5 rounded-[6px] text-xs font-semibold transition-all",
                    modalType === "update"
                      ? "bg-white text-neutral-900 shadow-xs"
                      : "text-neutral-500 hover:text-neutral-800",
                  )}
                >
                  {t("filters.updates")}
                </button>
              </div>

              {/* Title / Topic */}
              <div>
                <label
                  htmlFor="composer-topic"
                  className="block text-xs font-semibold text-neutral-700 mb-1"
                >
                  {t("postTitleLabel")}
                </label>
                <input
                  id="composer-topic"
                  type="text"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="e.g. Next.js 16 SSR state optimization"
                  className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-[8px] px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FD640F]"
                />
              </div>

              {/* Body */}
              <div>
                <label
                  htmlFor="composer-content"
                  className="block text-xs font-semibold text-neutral-700 mb-1"
                >
                  {t("postContentLabel")}
                </label>
                <textarea
                  id="composer-content"
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder={
                    modalType === "question"
                      ? t("questionContentPlaceholder")
                      : t("postContentPlaceholder")
                  }
                  className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-[8px] p-3 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FD640F] resize-none"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-[8px] text-xs font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors"
                >
                  {t("cancel")}
                </button>
                <button
                  type="submit"
                  disabled={!newContent.trim()}
                  className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white px-4 py-2 rounded-[8px] text-xs font-semibold shadow-xs transition-colors"
                >
                  {t("publish")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default StudentCommunityView;

