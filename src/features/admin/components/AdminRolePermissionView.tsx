"use client";

import { Pencil } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import {
  DataTable,
  DataTablePrevNext,
  type DataTableColumn,
} from "@/components/common/DataTable";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import { ADMIN_ROLE_PERMISSION_MOCK_DATA } from "../mocks/adminRolePermissionMockData";
import type {
  AdminModeratorAccessId,
  AdminModeratorDto,
  AdminModeratorStatus,
  AdminRolePermissionManagementDto,
} from "../types";

import { AdminModeratorAccessModal } from "./AdminModeratorAccessModal";
import { AdminRoleInviteCard } from "./AdminRoleInviteCard";

const ITEMS_PER_PAGE = 10;

export interface AdminRolePermissionViewProps {
  data?: AdminRolePermissionManagementDto;
  className?: string;
}

/**
 * Admin "Role & Permission Strategy" — heading + subtitle, the "Invite your team" card, then the
 * "Moderator Management" table (name, email, access, status, edit action) with Previous / Next.
 * Clicking the edit action opens the "Moderator access" dialog. Client state only.
 * LAYOUT: h1 block → invite card → h2 + count → DataTable card (summary + Previous/Next footer).
 */
export function AdminRolePermissionView({
  data = ADMIN_ROLE_PERMISSION_MOCK_DATA,
  className,
}: AdminRolePermissionViewProps) {
  const t = useTranslations("adminRolePermission");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [moderators, setModerators] = useState<AdminModeratorDto[]>(data.moderators);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const editingModerator = moderators.find((item) => item.id === editingId) ?? null;

  const totalCount = moderators.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const pageModerators = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return moderators.slice(start, start + ITEMS_PER_PAGE);
  }, [moderators, safePage]);

  const handleInvite = async (email: string) => {
    await Swal.fire({
      title: t("invite.successTitle"),
      text: t("invite.successText", { email }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const handleSave = (
    id: string,
    accessIds: AdminModeratorAccessId[],
    status: AdminModeratorStatus,
  ) => {
    setModerators((prev) =>
      prev.map((item) => (item.id === id ? { ...item, accessIds, status } : item)),
    );
    setEditingId(null);
  };

  const columns: DataTableColumn<AdminModeratorDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      emphasis: "primary",
      nowrap: true,
      cell: (moderator) => moderator.name,
    },
    {
      id: "email",
      header: t("columns.email"),
      nowrap: true,
      cell: (moderator) => moderator.email,
    },
    {
      id: "access",
      header: t("columns.access"),
      cell: (moderator) =>
        moderator.accessIds.map((id) => t(`access.${id}`)).join(", "),
    },
    {
      id: "status",
      header: t("columns.status"),
      emphasis: "none",
      cell: (moderator) => (
        <Badge variant={moderator.status === "active" ? "live" : "neutral"}>
          {t(`status.${moderator.status}`)}
        </Badge>
      ),
    },
    {
      id: "action",
      header: t("columns.action"),
      emphasis: "none",
      cell: (moderator) => (
        <button
          type="button"
          aria-label={t("editAccess", { name: moderator.name })}
          onClick={() => setEditingId(moderator.id)}
          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[6px] text-neutral-700 transition-colors hover:bg-neutral-100"
        >
          <Pencil className="size-3.5" aria-hidden="true" />
        </button>
      ),
    },
  ];

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="max-w-3xl text-xs text-neutral-500 sm:text-sm">{t("subtitle")}</p>
      </div>

      <AdminRoleInviteCard onInvite={handleInvite} />

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-manrope text-lg font-bold text-neutral-900">
            {t("moderators.heading")}
          </h2>
          <p className="text-sm text-neutral-500">
            {t("moderators.count", { count: numberFormatter.format(totalCount) })}
          </p>
        </div>

        <DataTable
          ariaLabel={t("moderators.heading")}
          columns={columns}
          rows={pageModerators}
          getRowKey={(moderator) => moderator.id}
          emptyState={
            <p className="p-8 text-center text-sm text-neutral-500">{t("emptyText")}</p>
          }
          summary={t("showingResults", {
            start: numberFormatter.format(startIdx),
            end: numberFormatter.format(endIdx),
            total: numberFormatter.format(totalCount),
          })}
          summaryClassName="text-[#FD640F] sm:text-[#FD640F]"
          footerActions={
            <DataTablePrevNext
              previousLabel={t("previous")}
              nextLabel={t("next")}
              onPrevious={() => setCurrentPage(Math.max(1, safePage - 1))}
              onNext={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
              disablePrevious={safePage <= 1}
              disableNext={safePage >= totalPages}
            />
          }
        />
      </div>

      <AdminModeratorAccessModal
        moderator={editingModerator}
        onClose={() => setEditingId(null)}
        onSave={handleSave}
      />
    </div>
  );
}
