"use client";

import { ArrowLeft, CornerDownRight, Heart, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useRef, useState } from "react";

import { useAuth } from "@/features/auth/context/AuthContext";
import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type {
  CommunityCommentDto,
  CommunityCommentReplyDto,
  StudentCommunityPostDto,
} from "../types";
import {
  StudentCommunityPostCard,
  type UpdatedCommunityPostData,
} from "./StudentCommunityPostCard";

export interface StudentCommunityPostDetailViewProps {
  post: StudentCommunityPostDto;
  basePath?: string;
  fallbackRole?: "student" | "instructor";
  className?: string;
}

export function StudentCommunityPostDetailView({
  post,
  basePath = "/student/dashboard/community",
  fallbackRole = "student",
  className,
}: StudentCommunityPostDetailViewProps) {
  const t = useTranslations("studentLearning.community");
  const { user } = useAuth();
  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  const fallbackAccount =
    fallbackRole === "instructor" ? DEMO_ACCOUNTS.instructor : DEMO_ACCOUNTS.student;
  const currentUser = user ?? fallbackAccount;
  const userInitials = useMemo(() => {
    const parts = (currentUser.name || "Student User").split(" ");
    if (parts.length >= 2) {
      return `${parts[0]?.charAt(0) ?? ""}${parts[1]?.charAt(0) ?? ""}`.toUpperCase();
    }
    return (currentUser.name || "EM").slice(0, 2).toUpperCase();
  }, [currentUser.name]);

  const [currentPost, setCurrentPost] = useState<StudentCommunityPostDto>(post);
  const [comments, setComments] = useState<CommunityCommentDto[]>(post.comments ?? []);
  const [newCommentText, setNewCommentText] = useState<string>("");
  const [replyingToCommentId, setReplyingToCommentId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<string>("");
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({
    "comm-1": true,
  });

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCommentText.trim();
    if (!trimmed) return;

    const newComment: CommunityCommentDto = {
      id: `comm-${Date.now()}`,
      authorName: currentUser.name,
      authorInitials: userInitials,
      authorAvatarColor: "bg-[#EFF6FF] text-[#1E3A8A]",
      content: trimmed,
      createdAt: "Just now",
      likesCount: 0,
      isLiked: false,
      replies: [],
    };

    setComments((prev) => [newComment, ...prev]);
    setNewCommentText("");
  };

  const handleToggleCommentLike = (commentId: string) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id === commentId) {
          const nextLiked = !c.isLiked;
          return {
            ...c,
            isLiked: nextLiked,
            likesCount: (c.likesCount ?? 0) + (nextLiked ? 1 : -1),
          };
        }
        return c;
      }),
    );
  };

  const handleToggleReplies = (commentId: string) => {
    setExpandedReplies((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const handleAddReply = (commentId: string, e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;

    const newReply: CommunityCommentReplyDto = {
      id: `rep-${Date.now()}`,
      authorName: currentUser.name,
      authorInitials: userInitials,
      authorAvatarColor: "bg-[#EFF6FF] text-[#1E3A8A]",
      content: trimmed,
      createdAt: "Just now",
      likesCount: 0,
      isLiked: false,
    };

    setComments((prev) =>
      prev.map((c) => {
        if (c.id === commentId) {
          return {
            ...c,
            replies: [...(c.replies ?? []), newReply],
          };
        }
        return c;
      }),
    );

    setExpandedReplies((prev) => ({ ...prev, [commentId]: true }));
    setReplyText("");
    setReplyingToCommentId(null);
  };

  return (
    <div className={cn("w-full max-w-full flex flex-col gap-4 sm:gap-6", className)}>
      {/* 1. Back Button */}
      <div className="flex items-center">
        <Link
          href={basePath}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-normal text-[#272727] hover:text-neutral-900 transition-colors font-inter group cursor-pointer"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>{t("back")}</span>
        </Link>
      </div>

      {/* 2. Main Post Card */}
      <StudentCommunityPostCard
        post={{
          ...currentPost,
          commentsCount: comments.length,
          comments,
        }}
        isDetailView
        basePath={basePath}
        onEdit={(_id, data: UpdatedCommunityPostData) => {
          setCurrentPost((prev) => ({
            ...prev,
            content: data.content,
            postType: data.postType,
            attachment: data.attachment,
          }));
        }}
        onCommentClick={() => commentInputRef.current?.focus()}
      />

      {/* 3. Comments Section Card (Optimized for full responsive breathing room) */}
      <section
        id="comments-section"
        aria-label="Community comments"
        className="w-full bg-white rounded-[12px] p-3.5 sm:p-6 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5 sm:gap-6"
      >
        {/* Comments Count Heading */}
        <div className="border-b border-[#F3F4F6] pb-3">
          <h2 className="font-inter font-semibold text-sm sm:text-base text-[#111827]">
            {t("commentsHeading", { count: comments.length })}
          </h2>
        </div>

        {/* Add Comment Box: Clean responsive layout with full-width textarea */}
        <form onSubmit={handleAddComment} className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <div className="size-7 sm:size-8 rounded-full bg-[#EFF6FF] text-[#1E3A8A] font-bold text-xs flex items-center justify-center shrink-0 select-none">
              {userInitials}
            </div>
            <span className="font-manrope text-xs sm:text-sm font-semibold text-neutral-800">
              {currentUser.name}
            </span>
          </div>

          <label htmlFor="post-comment-input" className="sr-only">
            {t("addCommentPlaceholder")}
          </label>
          <textarea
            id="post-comment-input"
            ref={commentInputRef}
            rows={3}
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            placeholder={t("addCommentPlaceholder")}
            className="w-full bg-[#F9FAFB] sm:bg-white border border-[#D1D5DB] rounded-[8px] p-3 text-xs sm:text-sm text-[#1F2937] placeholder:text-[#6B7280] font-inter focus:outline-none focus:border-[#FD640F] focus:ring-1 focus:ring-[#FD640F] shadow-2xs resize-y min-h-[80px]"
          />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!newCommentText.trim()}
              className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white font-semibold text-xs sm:text-sm rounded-[6px] px-4 py-2 flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Send className="size-3.5" />
              <span>{t("commentSubmit")}</span>
            </button>
          </div>
        </form>

        {/* Comments List */}
        <div className="flex flex-col gap-5 pt-1">
          {comments.map((comment) => {
            const hasReplies = (comment.replies?.length ?? 0) > 0;
            const areRepliesOpen = expandedReplies[comment.id] ?? false;

            return (
              <div
                key={comment.id}
                className="flex flex-col gap-2 border-b border-[#F3F4F6] pb-4 last:border-b-0 last:pb-0"
              >
                {/* Comment Author Header: Avatar + Name + Timestamp */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={cn(
                        "size-7 sm:size-8 rounded-full font-bold text-xs flex items-center justify-center shrink-0 select-none",
                        comment.authorAvatarColor ?? "bg-[#FFEDD5] text-[#9A3412]",
                      )}
                    >
                      {comment.authorInitials}
                    </div>
                    <span className="font-manrope text-xs sm:text-sm font-bold text-[#111827] truncate">
                      {comment.authorName}
                    </span>
                  </div>

                  <span className="text-[11px] text-[#6B7280] font-inter shrink-0">
                    {comment.createdAt}
                  </span>
                </div>

                {/* Comment Speech Bubble: Full width for natural reading */}
                <div className="bg-[#F4F5F7] rounded-[12px] p-3 sm:p-4">
                  <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#1F2937] leading-[1.625] whitespace-pre-wrap break-words">
                    {comment.content}
                  </p>
                </div>

                {/* Actions Row */}
                <div className="px-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium font-inter text-[#6B7280]">
                  <button
                    type="button"
                    onClick={() => handleToggleCommentLike(comment.id)}
                    className={cn(
                      "hover:text-[#FD640F] transition-colors flex items-center gap-1 cursor-pointer",
                      comment.isLiked ? "text-[#FD640F] font-semibold" : "",
                    )}
                  >
                    <Heart className={cn("size-3", comment.isLiked ? "fill-[#FD640F]" : "")} />
                    <span>{t("like")}</span>
                    {(comment.likesCount ?? 0) > 0 && (
                      <span>({comment.likesCount})</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setReplyingToCommentId((prev) =>
                        prev === comment.id ? null : comment.id,
                      )
                    }
                    className="hover:text-neutral-900 transition-colors cursor-pointer"
                  >
                    {t("reply")}
                  </button>

                  {hasReplies && (
                    <button
                      type="button"
                      onClick={() => handleToggleReplies(comment.id)}
                      className="text-[#2563EB] hover:underline transition-all cursor-pointer whitespace-nowrap"
                    >
                      {areRepliesOpen
                        ? t("hideReplies")
                        : (comment.replies?.length ?? 0) === 1
                          ? t("viewReply", { count: 1 })
                          : t("viewReplies", { count: comment.replies?.length ?? 0 })}
                    </button>
                  )}
                </div>

                {/* Inline Reply Form: Stacks cleanly without horizontal overflow */}
                {replyingToCommentId === comment.id && (
                  <form
                    onSubmit={(e) => handleAddReply(comment.id, e)}
                    className="mt-1 flex flex-col gap-2 w-full bg-[#F9FAFB] p-2.5 rounded-[8px] border border-[#E5E7EB]"
                  >
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
                      <CornerDownRight className="size-3 text-[#FD640F]" />
                      <span>{t("replyPlaceholder", { name: comment.authorName })}</span>
                    </div>

                    <input
                      type="text"
                      autoFocus
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write your response..."
                      className="w-full bg-white border border-[#D1D5DB] rounded-[6px] px-3 py-2 text-xs text-[#1F2937] placeholder:text-[#6B7280] font-inter focus:outline-none focus:border-[#FD640F]"
                    />

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReplyingToCommentId(null)}
                        className="text-neutral-500 hover:text-neutral-800 text-xs px-2.5 py-1.5 rounded-[6px] cursor-pointer"
                      >
                        {t("cancel")}
                      </button>
                      <button
                        type="submit"
                        disabled={!replyText.trim()}
                        className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white font-medium text-xs rounded-[6px] px-3 py-1.5 transition-colors cursor-pointer"
                      >
                        {t("reply")}
                      </button>
                    </div>
                  </form>
                )}

                {/* Nested Replies: Clean tree with full text width */}
                {hasReplies && areRepliesOpen && (
                  <div className="mt-2 pl-3 sm:pl-4 border-l-2 border-[#E5E7EB] flex flex-col gap-3">
                    {comment.replies?.map((rep) => (
                      <div key={rep.id} className="flex flex-col gap-1.5 w-full">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className={cn(
                                "size-6 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 select-none",
                                rep.authorAvatarColor ?? "bg-[#DBEAFE] text-[#1E40AF]",
                              )}
                            >
                              {rep.authorInitials}
                            </div>
                            <span className="font-manrope text-xs font-bold text-[#111827] truncate">
                              {rep.authorName}
                            </span>
                          </div>

                          <span className="text-[11px] text-[#6B7280] font-inter shrink-0">
                            {rep.createdAt}
                          </span>
                        </div>

                        <div className="bg-[#F4F5F7] rounded-[10px] p-2.5 sm:p-3 w-full">
                          <p className="font-plus-jakarta-sans text-xs text-[#1F2937] leading-relaxed break-words whitespace-pre-wrap">
                            {rep.content}
                          </p>
                        </div>

                        <div className="px-1 flex items-center gap-3 text-[11px] text-[#6B7280]">
                          <button
                            type="button"
                            className="hover:text-[#FD640F] transition-colors cursor-pointer"
                          >
                            {t("like")}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
export default StudentCommunityPostDetailView;
