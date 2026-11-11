"use client";

import { ArrowLeft, Heart, Send } from "lucide-react";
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
import { StudentCommunityPostCard } from "./StudentCommunityPostCard";

export interface StudentCommunityPostDetailViewProps {
  post: StudentCommunityPostDto;
  className?: string;
}

export function StudentCommunityPostDetailView({
  post,
  className,
}: StudentCommunityPostDetailViewProps) {
  const t = useTranslations("studentLearning.community");
  const { user } = useAuth();
  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  const currentUser = user ?? DEMO_ACCOUNTS.student;
  const userInitials = useMemo(() => {
    const parts = (currentUser.name || "Student User").split(" ");
    if (parts.length >= 2) {
      return `${parts[0]?.charAt(0) ?? ""}${parts[1]?.charAt(0) ?? ""}`.toUpperCase();
    }
    return (currentUser.name || "EM").slice(0, 2).toUpperCase();
  }, [currentUser.name]);

  const [postContent, setPostContent] = useState<string>(post.content);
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
          href="/student/dashboard/community"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-normal text-[#272727] hover:text-neutral-900 transition-colors font-inter group cursor-pointer"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>{t("back")}</span>
        </Link>
      </div>

      {/* 2. Main Post Card */}
      <StudentCommunityPostCard
        post={{
          ...post,
          content: postContent,
          commentsCount: comments.length,
          comments,
        }}
        isDetailView
        onEdit={(_id, newContent) => setPostContent(newContent)}
        onCommentClick={() => commentInputRef.current?.focus()}
      />

      {/* 3. Comments Section Card (Figma fidelity with full responsiveness) */}
      <section
        id="comments-section"
        aria-label="Community comments"
        className="w-full bg-white rounded-[12px] p-4 sm:p-6 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5 sm:gap-6"
      >
        {/* Comments Count Heading */}
        <div>
          <h2 className="font-inter font-semibold text-sm sm:text-base text-[#111827]">
            {t("commentsHeading", { count: comments.length })}
          </h2>
        </div>

        {/* Add Comment Box */}
        <div className="flex items-start gap-2.5 sm:gap-4">
          <div className="size-8 sm:size-10 rounded-full bg-[#EFF6FF] text-[#1E3A8A] font-medium text-xs sm:text-sm flex items-center justify-center shrink-0 select-none">
            {userInitials}
          </div>

          <form onSubmit={handleAddComment} className="flex-1 flex flex-col gap-2.5 sm:gap-3 min-w-0">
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
              className="w-full bg-white border border-[#D1D5DB] rounded-[8px] p-2.5 sm:p-3 text-xs sm:text-sm text-[#1F2937] placeholder:text-[#6B7280] font-inter focus:outline-none focus:border-[#FD640F] focus:ring-1 focus:ring-[#FD640F] shadow-2xs resize-y min-h-[75px] sm:min-h-[96px]"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!newCommentText.trim()}
                className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white font-semibold text-xs sm:text-sm rounded-[6px] px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Send className="size-3.5" />
                <span>{t("commentSubmit")}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Comments List */}
        <div className="flex flex-col gap-5 sm:gap-6 pt-1">
          {comments.map((comment) => {
            const hasReplies = (comment.replies?.length ?? 0) > 0;
            const areRepliesOpen = expandedReplies[comment.id] ?? false;

            return (
              <div key={comment.id} className="flex items-start gap-2.5 sm:gap-4">
                {/* Author Avatar */}
                <div
                  className={cn(
                    "size-8 sm:size-10 rounded-full font-medium text-xs sm:text-sm flex items-center justify-center shrink-0 select-none",
                    comment.authorAvatarColor ?? "bg-[#FFEDD5] text-[#9A3412]",
                  )}
                >
                  {comment.authorInitials}
                </div>

                {/* Comment Content + Actions */}
                <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                  {/* Bubble */}
                  <div className="bg-[#F4F5F7] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] p-3 sm:p-4 flex flex-col gap-1 sm:gap-1.5">
                    <span className="font-manrope text-xs sm:text-sm font-bold text-[#111827]">
                      {comment.authorName}
                    </span>
                    <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#1F2937] leading-[1.625] whitespace-pre-wrap break-words">
                      {comment.content}
                    </p>
                  </div>

                  {/* Actions Row */}
                  <div className="px-1 sm:px-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium font-inter text-[#6B7280]">
                    <span>{comment.createdAt}</span>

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
                        className="text-[#2563EB] hover:underline transition-all cursor-pointer"
                      >
                        {areRepliesOpen
                          ? t("hideReplies")
                          : (comment.replies?.length ?? 0) === 1
                            ? t("viewReply", { count: 1 })
                            : t("viewReplies", { count: comment.replies?.length ?? 0 })}
                      </button>
                    )}
                  </div>

                  {/* Inline Reply Form */}
                  {replyingToCommentId === comment.id && (
                    <form
                      onSubmit={(e) => handleAddReply(comment.id, e)}
                      className="mt-2 pl-1 sm:pl-2 flex items-center gap-2"
                    >
                      <input
                        type="text"
                        autoFocus
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={t("replyPlaceholder", { name: comment.authorName })}
                        className="flex-1 bg-white border border-[#D1D5DB] rounded-[6px] px-2.5 py-1.5 text-xs text-[#1F2937] placeholder:text-[#6B7280] font-inter focus:outline-none focus:border-[#FD640F]"
                      />
                      <button
                        type="submit"
                        disabled={!replyText.trim()}
                        className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white font-medium text-xs rounded-[6px] px-3 py-1.5 transition-colors cursor-pointer"
                      >
                        {t("reply")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setReplyingToCommentId(null)}
                        className="text-neutral-400 hover:text-neutral-700 text-xs px-1.5 cursor-pointer"
                      >
                        {t("cancel")}
                      </button>
                    </form>
                  )}

                  {/* Nested Replies */}
                  {hasReplies && areRepliesOpen && (
                    <div className="mt-2.5 sm:mt-3 pl-2 sm:pl-4 border-l-2 border-[#E5E7EB] flex flex-col gap-2.5 sm:gap-3">
                      {comment.replies?.map((rep) => (
                        <div key={rep.id} className="flex items-start gap-2 sm:gap-3">
                          <div
                            className={cn(
                              "size-7 sm:size-8 rounded-full font-medium text-[10px] sm:text-xs flex items-center justify-center shrink-0 select-none",
                              rep.authorAvatarColor ?? "bg-[#DBEAFE] text-[#1E40AF]",
                            )}
                          >
                            {rep.authorInitials}
                          </div>
                          <div className="flex-1 flex flex-col gap-1 min-w-0">
                            <div className="bg-[#F4F5F7] rounded-[10px] sm:rounded-[12px] p-2.5 sm:p-3 flex flex-col gap-0.5 sm:gap-1">
                              <span className="font-manrope text-xs font-bold text-[#111827]">
                                {rep.authorName}
                              </span>
                              <p className="font-plus-jakarta-sans text-xs text-[#1F2937] leading-relaxed break-words">
                                {rep.content}
                              </p>
                            </div>
                            <div className="px-1 sm:px-2 flex items-center gap-3 text-[11px] font-medium font-inter text-[#6B7280]">
                              <span>{rep.createdAt}</span>
                              <button
                                type="button"
                                className="hover:text-[#FD640F] transition-colors cursor-pointer"
                              >
                                {t("like")}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
export default StudentCommunityPostDetailView;
