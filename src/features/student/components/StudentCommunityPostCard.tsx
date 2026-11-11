"use client";

import { Check, Download, FileText, Heart, MessageSquare, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

import type { StudentCommunityPostDto } from "../types";

export interface StudentCommunityPostCardProps {
  post: StudentCommunityPostDto;
  onLikeToggle?: (postId: string) => void;
  onCommentAdd?: (postId: string, text: string) => void;
  className?: string;
}

export function StudentCommunityPostCard({
  post,
  onLikeToggle,
  onCommentAdd,
  className,
}: StudentCommunityPostCardProps) {
  const t = useTranslations("studentLearning.community");

  const [isLiked, setIsLiked] = useState<boolean>(post.isLiked ?? false);
  const [likesCount, setLikesCount] = useState<number>(post.reactionsCount);
  const [showComments, setShowComments] = useState<boolean>(false);
  const [commentText, setCommentText] = useState<string>("");
  const [commentsList, setCommentsList] = useState<string[]>([]);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const handleLikeClick = () => {
    const nextState = !isLiked;
    setIsLiked(nextState);
    setLikesCount((prev) => (nextState ? prev + 1 : Math.max(0, prev - 1)));
    if (onLikeToggle) {
      onLikeToggle(post.id);
    }
  };

  const handleShareClick = async () => {
    try {
      if (typeof window !== "undefined") {
        await navigator.clipboard.writeText(
          `${window.location.origin}/student/dashboard/community#${post.id}`,
        );
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2500);
      }
    } catch {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handleDownloadAttachment = () => {
    if (!post.attachment) return;
    setDownloadToast(post.attachment.fileName);
    setTimeout(() => setDownloadToast(null), 3000);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    setCommentsList((prev) => [...prev, trimmed]);
    setCommentText("");
    if (onCommentAdd) {
      onCommentAdd(post.id, trimmed);
    }
  };

  const renderBadge = () => {
    if (post.postType === "question") {
      return (
        <div className="bg-[#FFEDD5] px-1.5 py-0.5 rounded-[4px] inline-flex items-center">
          <span className="text-[#C2410C] text-[10px] font-bold font-plus-jakarta-sans uppercase tracking-[0.5px] leading-tight">
            {t("postTypes.question")}
          </span>
        </div>
      );
    }

    if (post.postType === "update") {
      return (
        <div className="bg-[#121212] px-1.5 py-0.5 rounded-[4px] inline-flex items-center">
          <span className="text-white text-[10px] font-bold font-plus-jakarta-sans uppercase tracking-[0.5px] leading-tight">
            {t("postTypes.update")}
          </span>
        </div>
      );
    }

    return (
      <div className="bg-[#DDDDDD] px-1.5 py-0.5 rounded-[4px] inline-flex items-center">
        <span className="text-[#222222] text-[10px] font-bold font-plus-jakarta-sans uppercase tracking-[0.5px] leading-tight">
          {t("postTypes.post")}
        </span>
      </div>
    );
  };

  const totalComments = post.commentsCount + commentsList.length;

  return (
    <article
      id={post.id}
      className={cn(
        "w-full bg-white rounded-[12px] p-4 sm:p-5 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5 transition-shadow hover:shadow-[0px_2px_8px_rgba(0,0,0,0.06)]",
        className,
      )}
    >
      {/* Toast Notification when downloading */}
      {downloadToast && (
        <div className="rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white shadow-md flex items-center justify-between">
          <span>{t("downloadToast", { fileName: downloadToast })}</span>
        </div>
      )}

      {/* 1. Author Row: Avatar + Name + Type Pill */}
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "size-10 rounded-full flex items-center justify-center font-bold text-base shrink-0 select-none",
            post.authorAvatarColor ?? "bg-[#DBEAFE] text-[#1E40AF]",
          )}
        >
          {post.authorInitials}
        </div>

        <div className="flex flex-col items-start gap-1">
          <span className="font-manrope text-sm font-bold text-[#111827] leading-tight">
            {post.authorName}
          </span>
          {renderBadge()}
        </div>
      </div>

      {/* 2. Post Body Paragraph */}
      <div className="pt-0.5">
        <p className="font-plus-jakarta-sans text-sm text-[#1F2937] leading-[1.625] break-words">
          {post.content}
        </p>
      </div>

      {/* 3. Attachment Box (Figma design specs) */}
      {post.attachment && (
        <div className="w-full bg-[#F9FAFB] rounded-[8px] p-3 border border-[#E5E7EB] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="size-10 bg-white rounded-[4px] border border-[#E5E7EB] flex items-center justify-center shrink-0 text-[#3B82F6]">
              <FileText className="size-5" />
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-inter text-sm font-medium text-[#111827] truncate">
                {post.attachment.fileName}
              </span>
              <span className="font-inter text-xs text-[#6B7280]">
                {post.attachment.fileType} · {post.attachment.fileSize}
                {post.attachment.filePages ? ` · ${post.attachment.filePages}` : ""}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadAttachment}
            className="bg-white border border-[#D1D5DB] text-xs font-medium text-[#374151] px-3 py-1.5 rounded-[4px] shadow-2xs hover:bg-neutral-50 hover:text-neutral-900 transition-colors flex items-center gap-1.5 shrink-0"
          >
            <Download className="size-3.5" />
            <span>{t("download")}</span>
          </button>
        </div>
      )}

      {/* 4. Stats Row */}
      <div className="border-b border-[#F3F4F6] pb-2 pt-1 flex items-center justify-between text-xs text-[#6B7280] font-inter">
        <span>
          {t("reactionsAndComments", {
            reactions: likesCount,
            comments: totalComments,
          })}
        </span>
        <span>{t("sharesCount", { count: post.sharesCount })}</span>
      </div>

      {/* 5. Bottom Actions Row */}
      <div className="pt-0.5 flex items-center justify-between sm:justify-start sm:gap-6 text-sm font-inter font-medium">
        {/* Like */}
        <button
          type="button"
          onClick={handleLikeClick}
          className={cn(
            "inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] transition-colors",
            isLiked
              ? "text-[#FD640F] font-semibold bg-[#FFF7ED]"
              : "text-[#4B5563] hover:text-[#111827] hover:bg-neutral-50",
          )}
        >
          <Heart className={cn("size-4", isLiked ? "fill-[#FD640F]" : "")} />
          <span>{isLiked ? t("liked") : t("like")}</span>
        </button>

        {/* Comment */}
        <button
          type="button"
          onClick={() => setShowComments((prev) => !prev)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[#4B5563] hover:text-[#111827] hover:bg-neutral-50 transition-colors"
        >
          <MessageSquare className="size-4" />
          <span>{t("comment")}</span>
        </button>

        {/* Share */}
        <button
          type="button"
          onClick={handleShareClick}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[#4B5563] hover:text-[#111827] hover:bg-neutral-50 transition-colors"
        >
          {copiedShare ? (
            <>
              <Check className="size-4 text-emerald-600" />
              <span className="text-emerald-700 font-semibold">{t("sharedToast")}</span>
            </>
          ) : (
            <>
              <Share2 className="size-4" />
              <span>{t("share")}</span>
            </>
          )}
        </button>
      </div>

      {/* 6. Expandable Comment Section */}
      {showComments && (
        <div className="mt-2 pt-3 border-t border-[#F3F4F6] flex flex-col gap-3">
          {commentsList.map((comm, idx) => (
            <div
              key={idx}
              className="bg-[#F9FAFB] rounded-[8px] p-2.5 text-xs text-[#374151] font-plus-jakarta-sans"
            >
              <span className="font-bold text-neutral-900 block mb-0.5">You</span>
              {comm}
            </div>
          ))}

          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={t("comments.placeholder")}
              className="flex-1 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[8px] px-3 py-2 text-xs text-[#1F2937] placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-[#FD640F]"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white text-xs font-semibold px-3 py-2 rounded-[8px] transition-colors"
            >
              {t("comments.submit")}
            </button>
          </form>
        </div>
      )}
    </article>
  );
}
export default StudentCommunityPostCard;
