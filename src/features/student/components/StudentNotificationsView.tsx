"use client";

import {
  Bell,
  BellOff,
  Check,
  CheckCircle2,
  FileText,
  PlayCircle,
  Trash2,
  Users,
  Video,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { MOCK_STUDENT_NOTIFICATIONS } from "../mocks/studentNotificationsMockData";
import type { StudentNotificationCategory, StudentNotificationDto } from "../types";

export interface StudentNotificationsViewProps {
  initialNotifications?: StudentNotificationDto[];
  className?: string;
}

export function StudentNotificationsView({
  initialNotifications = MOCK_STUDENT_NOTIFICATIONS,
  className,
}: StudentNotificationsViewProps) {
  const t = useTranslations("notifications");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [notifications, setNotifications] = useState<StudentNotificationDto[]>(
    initialNotifications,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(notifications.length / ITEMS_PER_PAGE);
  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

  // Paginated slice: displays at most 6 notifications per page
  const paginatedNotifications = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return notifications.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [notifications, safeCurrentPage]);

  const hasUnread = useMemo(
    () => notifications.some((item) => !item.isRead),
    [notifications],
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
    showToast(t("allMarkedReadToast"));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    );
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
    showToast(t("deletedToast"));
  };

  const renderCategoryIcon = (category: StudentNotificationCategory) => {
    switch (category) {
      case "live_classes":
        return <Video className="size-4 sm:size-4.5" />;
      case "recorded_videos":
        return <PlayCircle className="size-4 sm:size-4.5" />;
      case "resources":
        return <FileText className="size-4 sm:size-4.5" />;
      case "tests_exams":
        return <Bell className="size-4 sm:size-4.5" />;
      case "community":
        return <Users className="size-4 sm:size-4.5" />;
      default:
        return <Bell className="size-4 sm:size-4.5" />;
    }
  };

  return (
    <div
      id="student-notifications-catalog-top"
      className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans relative", className)}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 text-[#00A74B] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header Row (Exact match to Courses, Resources, Certificates, Progress typography) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        {/* Mark All as Read Button matching Figma */}
        {notifications.length > 0 && hasUnread && (
          <button
            type="button"
            onClick={handleMarkAllAsRead}
            className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 self-end rounded-[10px] bg-white px-3.5 py-1.5 font-plus-jakarta-sans text-xs font-bold text-neutral-800 outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-colors hover:bg-neutral-50 hover:outline-neutral-300 shadow-2xs sm:self-center"
          >
            <Check className="size-3.5 sm:size-4 text-neutral-700" />
            <span>{t("markAllAsRead")}</span>
          </button>
        )}
      </div>

      {/* 2. Notifications List Card Container */}
      <div className="flex flex-col rounded-[20px] sm:rounded-[24px] bg-white p-4 sm:p-6 outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#FFF4ED] text-[#FD640F] mb-3">
              <BellOff className="size-7" />
            </div>
            <h3 className="font-manrope text-base sm:text-lg font-bold text-neutral-900">
              {t("emptyTitle")}
            </h3>
            <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-1 max-w-md">
              {t("emptyDescription")}
            </p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-[#E8E6E2]/80">
            {paginatedNotifications.map((item, idx) => (
              <div
                key={`notif-${item.id}-${idx}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 py-4 first:pt-1 last:pb-1 transition-colors"
              >
                {/* Left: Icon, Category Badge, Message + Unread Dot, Timestamp */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  {/* Category Tinted Icon Box */}
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4ED] text-[#FD640F]">
                    {renderCategoryIcon(item.category)}
                  </div>

                  {/* Notification Content */}
                  <div className="flex flex-col min-w-0 gap-0.5">
                    {/* Category Badge */}
                    <div className="flex items-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F4F4F5] font-plus-jakarta-sans text-[9px] font-extrabold uppercase tracking-[0.4px] text-[#666666]">
                        {isBangla ? item.categoryLabelBn : item.categoryLabel}
                      </span>
                    </div>

                    {/* Message & Unread indicator */}
                    <div className="flex items-center gap-2">
                      <span className="font-manrope text-xs sm:text-[13px] font-medium text-[#121212] leading-snug">
                        {isBangla ? item.messageBn : item.message}
                      </span>
                      {!item.isRead && (
                        <span
                          className="size-1.5 sm:size-2 rounded-full bg-[#FD640F] shrink-0"
                          title={isBangla ? "অপঠিত" : "Unread"}
                        />
                      )}
                    </div>

                    {/* Timestamp */}
                    <span className="font-plus-jakarta-sans text-[10px] sm:text-xs text-[#999999] font-normal">
                      {isBangla ? item.timestampBn : item.timestamp}
                    </span>
                  </div>
                </div>

                {/* Right: CTA Action Link & Delete Trash Button */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0 self-end sm:self-center">
                  <Link
                    href={item.actionHref}
                    onClick={() => handleMarkAsRead(item.id)}
                    className="inline-flex items-center justify-center h-[34px] sm:h-[36px] px-3.5 sm:px-4 rounded-[8px] bg-white outline outline-1 outline-[#E8E6E2] -outline-offset-1 font-plus-jakarta-sans text-xs font-bold text-[#222222] hover:bg-neutral-50 hover:outline-neutral-300 transition-colors shadow-2xs cursor-pointer"
                  >
                    {isBangla ? item.actionLabelBn : item.actionLabel}
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="flex size-[34px] sm:size-[36px] items-center justify-center rounded-[8px] bg-white outline outline-1 outline-[#E8E6E2] -outline-offset-1 text-neutral-400 hover:text-red-500 hover:outline-red-200 hover:bg-red-50/50 transition-colors cursor-pointer"
                    aria-label={t("deleteNotification")}
                    title={t("deleteNotification")}
                  >
                    <Trash2 className="size-3.5 sm:size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Universal Pagination Component (Shows after 6 items) */}
      {totalPages > 1 && (
        <div className="mt-2 flex w-full justify-center pt-2 sm:mt-4 sm:pt-2">
          <Pagination
            page={safeCurrentPage}
            totalPages={totalPages}
            scrollToId="student-notifications-catalog-top"
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
      )}
    </div>
  );
}

export default StudentNotificationsView;

