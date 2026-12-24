"use client";

import { X } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Dialog heading */
  title: ReactNode;
  /** Accessible label of the close (X) button */
  closeLabel: string;
  /** Optional row rendered above the title (e.g. brand + badge) */
  eyebrow?: ReactNode;
  /** Optional supporting text rendered below the title */
  description?: ReactNode;
  children: ReactNode;
  /** Max-width of the dialog card. Defaults to `max-w-md`. */
  maxWidthClassName?: string;
  className?: string;
}

/**
 * Shared dialog shell. Closes on overlay click, the X button or Escape, and locks page scroll while open.
 * LAYOUT: Fixed blur overlay (`bg-[rgba(17,24,39,0.64)] backdrop-blur-[3px]`, centred, `p-4`) → white
 * `rounded-[8px]` card (`w-full max-w-md`) → header (title left, X right, `px-5 sm:px-6 pt-5 pb-4`) → body (`px-5 sm:px-6 pb-6`).
 */
export function Modal({
  open,
  onClose,
  title,
  closeLabel,
  eyebrow,
  description,
  children,
  maxWidthClassName,
  className,
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,24,39,0.64)] p-4 backdrop-blur-[3px]",
        className,
      )}
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]",
          maxWidthClassName ?? "max-w-md",
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className={cn(
            "flex justify-between gap-4 px-5 pt-5 pb-4 sm:px-6",
            eyebrow || description ? "items-start" : "items-center",
          )}
        >
          <div className="min-w-0">
            {eyebrow ? <div className="mb-2">{eyebrow}</div> : null}
            <h2
              id={titleId}
              className="font-manrope text-lg font-bold tracking-tight text-[#121212]"
            >
              {title}
            </h2>
            {description ? (
              <p className="font-plus-jakarta-sans mt-1 text-sm text-neutral-500">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-[#9CA3AF] transition-colors hover:bg-neutral-50 hover:text-[#6B7280]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 pb-6 sm:px-6">{children}</div>
      </div>
    </div>
  );
}
