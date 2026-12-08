"use client";

import {
  Check,
  Download,
  FileText,
  Heart,
  ImageIcon,
  MessageSquare,
  Paperclip,
  Pencil,
  Share2,
  Trash2,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type {
  CommunityAttachmentDto,
  CommunityPostType,
  StudentCommunityPostDto,
} from "../types";

export interface UpdatedCommunityPostData {
  content: string;
  postType: CommunityPostType;
  attachment?: CommunityAttachmentDto;
}

export interface StudentCommunityPostCardProps {
  post: StudentCommunityPostDto;
  isDetailView?: boolean;
  basePath?: string;
  onLikeToggle?: (postId: string) => void;
  onCommentClick?: () => void;
  onEdit?: (postId: string, data: UpdatedCommunityPostData) => void;
  onDelete?: (postId: string) => void;
  className?: string;
}

export function StudentCommunityPostCard({
  post,
  isDetailView = false,
  basePath = "/student/dashboard/community",
  onLikeToggle,
  onCommentClick,
  onEdit,
  onDelete,
  className,
}: StudentCommunityPostCardProps) {
  const t = useTranslations("studentLearning.community");

  const [isLiked, setIsLiked] = useState<boolean>(post.isLiked ?? false);
  const [likesCount, setLikesCount] = useState<number>(post.reactionsCount);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Local override state for edits (ensures immediate feedback and standalone resilience)
  const [localOverride, setLocalOverride] = useState<{
    content: string;
    postType: CommunityPostType;
    attachment?: CommunityAttachmentDto;
  } | null>(null);

  const displayContent = localOverride?.content ?? post.content;
  const displayType = localOverride?.postType ?? post.postType;
  const displayAttachment =
    localOverride !== null ? localOverride.attachment : post.attachment;

  // In-place full post editor states
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editContent, setEditContent] = useState<string>(displayContent);
  const [editType, setEditType] = useState<CommunityPostType>(displayType);
  const [editAttachment, setEditAttachment] = useState<
    CommunityAttachmentDto | undefined
  >(displayAttachment);
  const [isEdited, setIsEdited] = useState<boolean>(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);

  const editFileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const textareaCallbackRef = (node: HTMLTextAreaElement | null) => {
    textareaRef.current = node;
    if (node) {
      node.style.height = "auto";
      node.style.height = `${Math.max(100, node.scrollHeight)}px`;
      node.scrollTop = 0;
    }
  };

  // Only the author can edit/delete — never default others' posts to editable
  const isEditable = post.isCurrentUser === true;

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
          `${window.location.origin}${basePath}/${post.id}`,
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
    if (!displayAttachment) return;
    setDownloadToast(displayAttachment.fileName);
    setTimeout(() => setDownloadToast(null), 3000);
  };

  const handleStartEdit = () => {
    if (!isEditable) return;
    setShowDeleteConfirm(false);
    setEditContent(displayContent);
    setEditType(displayType === "update" ? "post" : displayType);
    setEditAttachment(displayAttachment);
    setIsEditing(true);
  };

  const handleConfirmDelete = () => {
    if (!isEditable) return;
    setShowDeleteConfirm(false);
    onDelete?.(post.id);
  };

  const handleCancelEdit = () => {
    setEditContent(displayContent);
    setEditType(displayType === "update" ? "post" : displayType);
    setEditAttachment(displayAttachment);
    setIsEditing(false);
  };

  const handleEditFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isImg = file.type.startsWith("image/");
    const ext = file.name.split(".").pop()?.toUpperCase() || (isImg ? "IMG" : "PDF");
    const newDto: CommunityAttachmentDto = {
      fileName: file.name,
      fileSize:
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${(file.size / 1024).toFixed(0)} KB`,
      filePages: isImg ? "Image Preview" : "PDF Document",
      fileType: ext,
      downloadUrl: URL.createObjectURL(file),
    };

    setEditAttachment(newDto);
    if (editFileInputRef.current) {
      editFileInputRef.current.value = "";
    }
  };

  const handleRemoveEditAttachment = () => {
    setEditAttachment(undefined);
    if (editFileInputRef.current) {
      editFileInputRef.current.value = "";
    }
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEditable) return;
    const trimmed = editContent.trim();
    if (!trimmed && !editAttachment) return;

    const finalContent = trimmed || (editAttachment ? editAttachment.fileName : "");

    setLocalOverride({
      content: finalContent,
      postType: editType,
      attachment: editAttachment,
    });
    setIsEdited(true);
    setIsEditing(false);

    if (onEdit) {
      onEdit(post.id, {
        content: finalContent,
        postType: editType,
        attachment: editAttachment,
      });
    }
  };

  const renderBadge = (type: CommunityPostType) => {
    if (type === "question") {
      return (
        <div className="bg-[#FFEDD5] px-1.5 py-0.5 rounded-[4px] inline-flex items-center">
          <span className="text-[#C2410C] text-[10px] font-bold font-plus-jakarta-sans uppercase tracking-[0.5px] leading-tight">
            {t("postTypes.question")}
          </span>
        </div>
      );
    }

    if (type === "update") {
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
    <>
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
            {renderBadge(displayType)}
          </div>
        </div>

        {/* Own-post actions: Edit + Delete */}
        {isEditable && !isEditing && (
          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={handleStartEdit}
              title={t("editPost")}
              aria-label={t("editPost")}
              className="cursor-pointer rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowDeleteConfirm(true)}
              title={t("deletePost")}
              aria-label={t("deletePost")}
              className="cursor-pointer rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* 2. Post Content or Full In-place Editor (own posts only) */}
      {isEditing && isEditable ? (
        <form onSubmit={handleSaveEdit} className="pt-1 flex flex-col gap-3">
          {/* Post Type Selector Switcher (Students can only post or ask questions) */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-neutral-500 font-inter">
              {t("selectPostType")}:
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEditType("post")}
                className={cn(
                  "px-2.5 py-1 rounded-[4px] text-[11px] font-bold font-plus-jakarta-sans uppercase tracking-[0.5px] transition-all cursor-pointer",
                  editType === "post"
                    ? "bg-[#222222] text-white shadow-xs"
                    : "bg-[#F3F4F6] text-[#4B5563] hover:bg-neutral-200",
                )}
              >
                {t("postTypes.post")}
              </button>

              <button
                type="button"
                onClick={() => setEditType("question")}
                className={cn(
                  "px-2.5 py-1 rounded-[4px] text-[11px] font-bold font-plus-jakarta-sans uppercase tracking-[0.5px] transition-all cursor-pointer",
                  editType === "question"
                    ? "bg-[#FFEDD5] text-[#C2410C] ring-1 ring-[#FDBA74] shadow-xs"
                    : "bg-[#F3F4F6] text-[#4B5563] hover:bg-neutral-200",
                )}
              >
                {t("postTypes.question")}
              </button>
            </div>
          </div>

          {/* Text Area (Auto-expanding with min-height so all text content is 100% visible) */}
          <textarea
            ref={textareaCallbackRef}
            value={editContent}
            onChange={(e) => {
              setEditContent(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = `${Math.max(100, e.target.scrollHeight)}px`;
            }}
            autoFocus
            className="w-full min-h-[100px] overflow-hidden bg-[#F9FAFB] border border-[#FD640F] rounded-[8px] p-2.5 sm:p-3 text-xs sm:text-sm text-[#1F2937] font-plus-jakarta-sans leading-[1.625] focus:outline-none focus:ring-1 focus:ring-[#FD640F] resize-none"
          />

          {/* Hidden File Input for Attachment editing/uploading */}
          <input
            ref={editFileInputRef}
            type="file"
            accept="image/*,application/pdf"
            className="hidden"
            onChange={handleEditFileChange}
          />

          {/* Attachment Box Editor */}
          {editAttachment ? (
            <div className="w-full bg-[#F9FAFB] rounded-[8px] p-2.5 sm:p-3 border border-[#E5E7EB] flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="size-8 sm:size-9 bg-white rounded-[4px] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  {["PNG", "JPG", "JPEG", "WEBP", "GIF"].includes(
                    editAttachment.fileType.toUpperCase(),
                  ) ? (
                    <ImageIcon className="size-4 sm:size-4.5 text-[#8B5CF6]" />
                  ) : (
                    <FileText className="size-4 sm:size-4.5 text-[#3B82F6]" />
                  )}
                </div>

                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-inter text-xs sm:text-sm font-medium text-[#111827] truncate">
                    {editAttachment.fileName}
                  </span>
                  <span className="font-inter text-[11px] text-[#6B7280] whitespace-nowrap">
                    {editAttachment.fileType} · {editAttachment.fileSize}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => editFileInputRef.current?.click()}
                  className="px-2.5 py-1 text-xs font-medium text-neutral-600 bg-white border border-neutral-200 hover:bg-neutral-50 rounded-[4px] transition-colors cursor-pointer"
                >
                  {t("changeAttachment")}
                </button>
                <button
                  type="button"
                  onClick={handleRemoveEditAttachment}
                  title={t("removeAttachment")}
                  className="p-1 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-[4px] transition-colors cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => editFileInputRef.current?.click()}
              className="w-full border border-dashed border-[#D1D5DB] rounded-[8px] p-2.5 sm:p-3 text-xs text-neutral-600 hover:text-neutral-900 hover:border-neutral-400 hover:bg-neutral-50/50 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Paperclip className="size-3.5 text-neutral-500" />
              <span>{t("attachFile")}</span>
            </button>
          )}

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-2 pt-0.5">
            <button
              type="button"
              onClick={handleCancelEdit}
              className="px-3 py-1.5 rounded-[6px] text-xs font-medium text-neutral-600 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              disabled={!editContent.trim() && !editAttachment}
              className="bg-[#FD640F] hover:bg-[#ea580c] disabled:opacity-50 text-white font-medium text-xs rounded-[6px] px-3.5 py-1.5 shadow-xs transition-colors cursor-pointer"
            >
              {t("save")}
            </button>
          </div>
        </form>
      ) : (
        <div className="pt-0.5">
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#1F2937] leading-[1.625] break-words whitespace-pre-wrap">
            {displayContent}
          </p>
        </div>
      )}

      {/* 3. Attachment Box (when not in edit mode) */}
      {!isEditing && displayAttachment && (
        <div className="w-full bg-[#F9FAFB] rounded-[8px] p-2.5 sm:p-3 border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <div className="size-9 sm:size-10 bg-white rounded-[4px] border border-[#E5E7EB] flex items-center justify-center shrink-0">
              {["PNG", "JPG", "JPEG", "WEBP", "GIF"].includes(
                displayAttachment.fileType.toUpperCase(),
              ) ? (
                <ImageIcon className="size-4.5 sm:size-5 text-[#8B5CF6]" />
              ) : (
                <FileText className="size-4.5 sm:size-5 text-[#3B82F6]" />
              )}
            </div>

            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-inter text-xs sm:text-sm font-medium text-[#111827] truncate">
                {displayAttachment.fileName}
              </span>
              <span className="font-inter text-[11px] sm:text-xs text-[#6B7280] whitespace-nowrap">
                {displayAttachment.fileType} · {displayAttachment.fileSize}
                {displayAttachment.filePages ? ` · ${displayAttachment.filePages}` : ""}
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
            href={`${basePath}/${post.id}`}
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
            href={`${basePath}/${post.id}`}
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

      {/* Delete confirmation modal (own posts only) */}
      {isEditable && showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`delete-post-modal-title-${post.id}`}
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            className="flex w-full max-w-sm flex-col gap-4 rounded-[16px] border border-[#E9E9EC] bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <h2
                id={`delete-post-modal-title-${post.id}`}
                className="font-manrope text-lg font-bold text-[#121212]"
              >
                {t("deletePost")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78] sm:text-[13px]">
                {t("deletePostConfirm")}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[9px] bg-red-600 px-4 text-xs font-bold text-white transition-colors hover:bg-red-700"
              >
                <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{t("deletePost")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default StudentCommunityPostCard;
