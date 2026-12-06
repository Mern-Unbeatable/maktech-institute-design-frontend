"use client";

import { CloudUpload, FileText, ImageIcon, Trash2, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface FileDropzoneProps {
  accept: string;
  label: string;
  hint: string;
  formatsLabel: string;
  sizeLabel: string;
  variant?: "video" | "image" | "file";
  fileName?: string | null;
  changeLabel?: string;
  removeLabel?: string;
  onFileSelect?: (file: File | null) => void;
  className?: string;
}

interface MediaDimensions {
  width: number;
  height: number;
}

/**
 * Dashed media upload dropzone (video / image) with intrinsic-size preview.
 * LAYOUT: Empty = centered icon + hints; filled = preview box sized to media W×H (max-w-full).
 */
export function FileDropzone({
  accept,
  label,
  hint,
  formatsLabel,
  sizeLabel,
  variant = "image",
  fileName,
  changeLabel = "Change",
  removeLabel = "Remove",
  onFileSelect,
  className,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState<MediaDimensions | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const clearPreview = () => {
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setDimensions(null);
  };

  const loadDimensions = (file: File, url: string) => {
    if (variant === "file") return;

    if (file.type.startsWith("video/") || variant === "video") {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        setDimensions({
          width: video.videoWidth,
          height: video.videoHeight,
        });
      };
      video.src = url;
      return;
    }

    const image = new window.Image();
    image.onload = () => {
      setDimensions({
        width: image.naturalWidth,
        height: image.naturalHeight,
      });
    };
    image.src = url;
  };

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0] ?? null;

    if (!file) {
      clearPreview();
      onFileSelect?.(null);
      return;
    }

    clearPreview();
    if (variant === "file") {
      onFileSelect?.(file);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    loadDimensions(file, url);
    onFileSelect?.(file);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    clearPreview();
    onFileSelect?.(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const openPicker = () => inputRef.current?.click();

  const hasPreview = Boolean(previewUrl);
  const displayName = fileName ?? null;

  if (variant === "file" && displayName) {
    return (
      <div
        className={cn(
          "relative flex w-full items-center gap-3 overflow-hidden rounded-[12px] bg-[#F7F7F5] px-4 py-3 outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)]",
          className,
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[rgba(0,31,61,0.05)] text-[#001F3D]">
          <FileText className="size-5" aria-hidden="true" />
        </div>
        <p className="font-plus-jakarta-sans min-w-0 flex-1 truncate text-sm font-medium text-[#0F172A]">
          {displayName}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openPicker}
            className="font-plus-jakarta-sans inline-flex cursor-pointer items-center rounded-md bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] outline outline-1 outline-[#E5E7EB] transition-opacity hover:opacity-90"
          >
            {changeLabel}
          </button>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={removeLabel}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md bg-white text-[#CD0000] outline outline-1 outline-[#E5E7EB] transition-opacity hover:opacity-90"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  if (hasPreview && previewUrl) {
    return (
      <div
        className={cn(
          "relative w-fit max-w-full overflow-hidden rounded-[12px] bg-[#F7F7F5] outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)]",
          className,
        )}
        style={
          dimensions
            ? {
                width: dimensions.width,
                maxWidth: "100%",
              }
            : { width: "100%" }
        }
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />

        {variant === "video" ? (
          <video
            src={previewUrl}
            controls
            playsInline
            className="block h-auto max-w-full"
            style={
              dimensions
                ? {
                    width: dimensions.width,
                    height: "auto",
                    aspectRatio: `${dimensions.width} / ${dimensions.height}`,
                  }
                : { width: "100%" }
            }
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- local blob preview
          <img
            src={previewUrl}
            alt={displayName ?? label}
            className="block h-auto max-w-full"
            width={dimensions?.width}
            height={dimensions?.height}
            style={
              dimensions
                ? {
                    width: dimensions.width,
                    height: "auto",
                    aspectRatio: `${dimensions.width} / ${dimensions.height}`,
                  }
                : { width: "100%" }
            }
          />
        )}

        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 py-3">
          <div className="min-w-0 flex-1">
            {displayName ? (
              <p className="font-plus-jakarta-sans truncate text-xs font-medium text-white sm:text-sm">
                {displayName}
              </p>
            ) : null}
            {dimensions ? (
              <p className="font-plus-jakarta-sans text-[11px] text-white/80">
                {dimensions.width}×{dimensions.height}px
              </p>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openPicker}
              className="font-plus-jakarta-sans inline-flex cursor-pointer items-center rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-medium text-[#0F172A] transition-opacity hover:opacity-90"
            >
              {changeLabel}
            </button>
            <button
              type="button"
              onClick={handleRemove}
              aria-label={removeLabel}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md bg-white/95 text-[#CD0000] transition-opacity hover:opacity-90"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={openPicker}
      onDragEnter={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setIsDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={cn(
        "relative flex min-h-[220px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-[12px] bg-[#F7F7F5] px-6 py-8 text-center outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)] transition-colors",
        isDragging && "bg-[#EEF2F7] outline-[#FD640F]/40",
        className,
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="flex size-14 items-center justify-center rounded-full bg-[rgba(0,31,61,0.05)] text-[#001F3D] sm:size-16">
        {variant === "video" ? (
          <Video className="size-6 sm:size-7" aria-hidden="true" />
        ) : variant === "file" ? (
          <FileText className="size-6 sm:size-7" aria-hidden="true" />
        ) : (
          <ImageIcon className="size-6 sm:size-7" aria-hidden="true" />
        )}
      </div>

      <div className="flex flex-col items-center gap-1">
        <p className="font-plus-jakarta-sans text-base font-bold text-[#0F172A] sm:text-lg">
          {label}
        </p>
        <p className="font-plus-jakarta-sans text-xs text-[#64748B] sm:text-sm">{hint}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-[#94A3B8]">
        <span className="inline-flex items-center gap-1 font-plus-jakarta-sans text-xs font-medium sm:text-sm">
          <CloudUpload className="size-3.5" aria-hidden="true" />
          {formatsLabel}
        </span>
        <span className="inline-flex items-center gap-1 font-plus-jakarta-sans text-xs font-medium sm:text-sm">
          <CloudUpload className="size-3.5" aria-hidden="true" />
          {sizeLabel}
        </span>
      </div>
    </button>
  );
}
