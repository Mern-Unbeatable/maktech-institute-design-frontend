"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils/cn";

import { ADMIN_MODERATOR_ACCESS_IDS } from "../mocks/adminRolePermissionMockData";
import type {
  AdminModeratorAccessId,
  AdminModeratorDto,
  AdminModeratorStatus,
} from "../types";

export interface AdminModeratorAccessModalProps {
  /** Moderator being edited; `null` keeps the dialog closed */
  moderator: AdminModeratorDto | null;
  onClose: () => void;
  onSave: (
    id: string,
    accessIds: AdminModeratorAccessId[],
    status: AdminModeratorStatus,
  ) => void;
}

const STATUS_OPTIONS: readonly AdminModeratorStatus[] = ["active", "disabled"];

/**
 * "Moderator access" dialog — a checkbox list of access areas, an Active / Disabled status
 * toggle and an orange Save button. Built on the shared `Modal`.
 * LAYOUT: Modal (`max-w-xs`) → header (title + X) → checkbox list → footer (status toggle | Save).
 */
export function AdminModeratorAccessModal({
  moderator,
  onClose,
  onSave,
}: AdminModeratorAccessModalProps) {
  const t = useTranslations("adminRolePermission");

  return (
    <Modal
      open={moderator !== null}
      onClose={onClose}
      title={t("modal.title")}
      closeLabel={t("modal.close")}
      maxWidthClassName="max-w-xs"
    >
      {moderator && (
        <ModeratorAccessForm
          key={moderator.id}
          moderator={moderator}
          onSave={onSave}
        />
      )}
    </Modal>
  );
}

interface ModeratorAccessFormProps {
  moderator: AdminModeratorDto;
  onSave: AdminModeratorAccessModalProps["onSave"];
}

function ModeratorAccessForm({ moderator, onSave }: ModeratorAccessFormProps) {
  const t = useTranslations("adminRolePermission");
  const [accessIds, setAccessIds] = useState<AdminModeratorAccessId[]>(
    moderator.accessIds,
  );
  const [status, setStatus] = useState<AdminModeratorStatus>(moderator.status);

  const toggleAccess = (id: AdminModeratorAccessId) => {
    setAccessIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-2.5">
        {ADMIN_MODERATOR_ACCESS_IDS.map((id) => {
          const checked = accessIds.includes(id);
          return (
            <li key={id}>
              <label className="font-plus-jakarta-sans flex cursor-pointer items-center gap-2.5 text-sm text-neutral-800">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAccess(id)}
                  className="size-4 cursor-pointer accent-[#FD640F]"
                />
                <span>{t(`accessOptions.${id}`)}</span>
              </label>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-3 border-t border-neutral-200 pt-4">
        <div className="flex items-center gap-1.5">
          {STATUS_OPTIONS.map((option) => {
            const isSelected = status === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setStatus(option)}
                className={cn(
                  "h-7 cursor-pointer rounded-[6px] border px-2.5 text-[11px] font-medium transition-colors",
                  isSelected
                    ? "border-[#FD640F] bg-[#FFF2EB] text-[#FD640F]"
                    : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50",
                )}
              >
                {t(`status.${option}`)}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSave(moderator.id, accessIds, status)}
          className="h-7 cursor-pointer rounded-[6px] bg-[#FD640F] px-4 text-[11px] font-medium text-white shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#ea580c]"
        >
          {t("modal.save")}
        </button>
      </div>
    </div>
  );
}
