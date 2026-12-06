"use client";

import { useTranslations } from "next-intl";

import { Modal } from "@/components/ui/Modal";

import type { AdminHelpRequestDto } from "../types";

export interface AdminHelpRequestDetailsModalProps {
  /** Request to show; the modal is closed when null */
  request: AdminHelpRequestDto | null;
  onClose: () => void;
}

/**
 * "Request Details" modal for a help request — requester name, email and phone, the subject in
 * uppercase, then the message body. Read-only.
 * LAYOUT: Shared `Modal` shell → name (bold) → email left / phone right row → subject (uppercase, bold) → message paragraph.
 */
export function AdminHelpRequestDetailsModal({
  request,
  onClose,
}: AdminHelpRequestDetailsModalProps) {
  const t = useTranslations("adminHelpCenter");

  return (
    <Modal
      open={request !== null}
      onClose={onClose}
      title={t("details.title")}
      closeLabel={t("details.close")}
    >
      {request ? (
        <div className="font-plus-jakarta-sans flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-bold text-[#121212]">{request.name}</p>
            <div className="flex items-center justify-between gap-4 text-xs text-[#6B7280]">
              <span className="min-w-0 break-all">{request.email}</span>
              <span className="shrink-0">{request.phone}</span>
            </div>
          </div>

          <p className="text-xs font-bold tracking-wide text-[#121212] uppercase">
            {request.subject}
          </p>

          <p className="text-sm leading-relaxed text-[#374151]">{request.message}</p>
        </div>
      ) : null}
    </Modal>
  );
}
