"use client";

import {
  Check,
  Download,
  FileText,
  Heart,
  ImageIcon,
  MessageSquare,
  Pencil,
  Share2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { StudentCommunityPostDto } from "../types";

export interface StudentCommunityPostCardProps {
  post: StudentCommunityPostDto;
  isDetailView?: boolean;
  onLikeToggle?: (postId: string) => void;
  onCommentClick?: () => void;
  onEdit?: (postId: string, newContent: string) => void;
  className?: string;
}

export function StudentCommunityPostCard({
  post,
  isDetailView = false,
  onLikeToggle,
  onCommentClick,
  onEdit,
  className,
}: StudentCommunityPostCardProps) {
  const t = useTranslations("studentLearning.community");

  const [isLiked, setIsLiked] = useState<boolean>(post.isLiked ?? false);
  const [likesCount, setLikesCount] = useState<number>(post.reactionsCount);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Edit State
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentContent, setCurrentContent] = useState<string>(post.content);
  const [editContent, setEditContent] = useState<string>(post.content);
  const [isEdited, setIsEdited] = useState<boolean>(false);

  const isEditable = post.isCurrentUser ?? true;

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
          `${window.location.origin}/student/dashboard/community/${post.id}`,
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

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = editContent.trim();
    if (!trimmed) return;
    setCurrentContent(trimmed);
    setIsEdited(true);
    setIsEditing(false);
    if (onEdit) {
      onEdit(post.id, trimmed);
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

  const totalComments = post.comments?.length ?? post.commentsCount;

  return (
    <article
      id={post.id}
      className={cn(
        "w-full bg-white rounded-[12px] p-3.5 sm:p-5 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3 sm:gap-3.5 transition-shadow hover:shadow-[0px_2px_8px_rgba(0,0,0,0.06)]",
        className,
      )}
    >
      {/* Toast Notification when downloading */}
      {downloadToast && (
        <div className="rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white shadow-md flex items-center justify-between">
          <span>{t("downloadToast", { fileName: downloadToast })}</span>
        </div>
      )}

      {/* 1. Author Row: Avatar + Name + Type Pill + Edit Action */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={cn(
              "size-9 sm:size-10 rounded-full flex items-center justify-center font-bold text-sm sm:text-base shrink-0 select-none",
              post.authorAvatarColor ?? "bg-[#DBEAFE] text-[#1E40AF]",
            )}
          >
            {post.authorInitials}
          </div>

          <div className="flex flex-col items-start gap-1 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-manrope text-sm font-bold text-[#111827] leading-tight truncate">
                {post.authorName}
              </span>
              {isEdited && (
                <span className="text-[11px] text-neutral-400 font-normal italic shrink-0">
                  ({t("edited")})
                </span>
              )}
            </div>
            {renderBadge()}
          </div>
        </div>

        {/* Edit Button for posts */}
        {isEditable && !isEditing && (
          <button
            type="button"
            onClick={() => {
              setEditContent(currentContent);
              setIsEditing(true);
            }}
            title={t("editPost")}
            className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer shrink-0"
          >
            <Pencil className="size-3.5" />
          </button>
        )}
      </div>

      {/* 2. Post Body Paragraph or In-place Editor */}
      {isEditing ? (
        <form onSubmit={handleSaveEdit} className="pt-1 flex flex-col gap-2">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            rows={3}
            autoFocus
            className="w-full bg-[#F9FAFB] border border-[#FD640F] rounded-[8px] p-2.5 sm:p-3 text-xs sm:text-sm text-[#1F2937] font-plus-jakarta-sans focus:outline-none focus:ring-1 focus:ring-[#FD640F] resize-y"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setEditContent(currentContent);
                setIsEditing(false);
              }}
              className="px-3 py-1.5 rounded-[6px] text-xs font-medium text-neutral-600 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              disabled={!editContent.trim()}
              className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white font-medium text-xs rounded-[6px] px-3.5 py-1.5 shadow-xs transition-colors cursor-pointer"
            >
              {t("save")}
            </button>
          </div>
        </form>
      ) : (
        <div className="pt-0.5">
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#1F2937] leading-[1.625] break-words whitespace-pre-wrap">
            {currentContent}
          </p>
        </div>
      )}

      {/* 3. Attachment Box (Figma design specs with mobile responsiveness) */}
      {post.attachment && (
        <div className="w-full bg-[#F9FAFB] rounded-[8px] p-2.5 sm:p-3 border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <div className="size-9 sm:size-10 bg-white rounded-[4px] border border-[#E5E7EB] flex items-center justify-center shrink-0">
              {["PNG", "JPG", "JPEG", "WEBP", "GIF"].includes(
                post.attachment.fileType.toUpperCase(),
              ) ? (
                <ImageIcon className="size-4.5 sm:size-5 text-[#8B5CF6]" />
              ) : (
                <FileText className="size-4.5 sm:size-5 text-[#3B82F6]" />
              )}
            </div>

            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-inter text-xs sm:text-sm font-medium text-[#111827] truncate">
                {post.attachment.fileName}
              </span>
              <span className="font-inter text-[11px] sm:text-xs text-[#6B7280] whitespace-nowrap">
                {post.attachment.fileType} · {post.attachment.fileSize}
                {post.attachment.filePages ? ` · ${post.attachment.filePages}` : ""}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadAttachment}
            className="w-full sm:w-auto justify-center bg-white border border-[#D1D5DB] text-xs font-medium text-[#374151] px-3 py-1.5 rounded-[4px] shadow-2xs hover:bg-neutral-50 hover:text-neutral-900 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Download className="size-3.5" />
            <span>{t("download")}</span>
          </button>
        </div>
      )}

      {/* 4. Stats Row */}
      <div className="border-b border-[#F3F4F6] pb-2 pt-1 flex items-center justify-between text-[11px] sm:text-xs text-[#6B7280] font-inter">
        {isDetailView ? (
          <span>
            {t("reactionsAndComments", {
              reactions: likesCount,
              comments: totalComments,
            })}
          </span>
        ) : (
          <Link
            href={`/student/dashboard/community/${post.id}`}
            className="hover:text-neutral-900 transition-colors"
          >
            {t("reactionsAndComments", {
              reactions: likesCount,
              comments: totalComments,
            })}
          </Link>
        )}
        <span>{t("sharesCount", { count: post.sharesCount })}</span>
      </div>

      {/* 5. Bottom Actions Row */}
      <div className="pt-0.5 flex items-center justify-between sm:justify-start sm:gap-6 text-xs sm:text-sm font-inter font-medium">
        {/* Like */}
        <button
          type="button"
          onClick={handleLikeClick}
          className={cn(
            "inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 rounded-[6px] transition-colors cursor-pointer",
            isLiked
              ? "text-[#FD640F] font-semibold bg-[#FFF7ED]"
              : "text-[#4B5563] hover:text-[#111827] hover:bg-neutral-50",
          )}
        >
          <Heart className={cn("size-3.5 sm:size-4", isLiked ? "fill-[#FD640F]" : "")} />
          <span>{isLiked ? t("liked") : t("like")}</span>
        </button>

        {/* Comment - clicking on comments opens the comments page when in feed list */}
        {isDetailView ? (
          <button
            type="button"
            onClick={onCommentClick}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 rounded-[6px] text-[#4B5563] hover:text-[#111827] hover:bg-neutral-50 transition-colors cursor-pointer"
          >
            <MessageSquare className="size-3.5 sm:size-4" />
            <span>{t("comment")}</span>
          </button>
        ) : (
          <Link
            href={`/student/dashboard/community/${post.id}`}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 rounded-[6px] text-[#4B5563] hover:text-[#111827] hover:bg-neutral-50 transition-colors cursor-pointer"
          >
            <MessageSquare className="size-3.5 sm:size-4" />
            <span>{t("comment")}</span>
          </Link>
        )}

        {/* Share */}
        <button
          type="button"
          onClick={handleShareClick}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 rounded-[6px] text-[#4B5563] hover:text-[#111827] hover:bg-neutral-50 transition-colors cursor-pointer"
        >
          {copiedShare ? (
            <>
              <Check className="size-3.5 sm:size-4 text-emerald-600" />
              <span className="text-emerald-700 font-semibold">{t("sharedToast")}</span>
            </>
          ) : (
            <>
              <Share2 className="size-3.5 sm:size-4" />
              <span>{t("share")}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
export default StudentCommunityPostCard;
