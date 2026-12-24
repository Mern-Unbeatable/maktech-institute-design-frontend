"use client";

import {
  Bell,
  BellOff,
  Check,
  CheckCircle2,
  FileText,
  HandCoins,
  PlayCircle,
  Trash2,
  UserPlus,
  Users,
  Video,
} from "lucide-react";
import { useLocale } from "next-intl";
import { useMemo, useState, type ReactNode } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

/** Shared notification categories across student / instructor / admin / affiliate feeds. */
export type NotificationFeedCategory =
  | "live_classes"
  | "recorded_videos"
  | "resources"
  | "tests_exams"
  | "community"
  | "assessment"
  | "enrollment"
  | "class"
  | "support"
  | "payout"
  | "system";

export interface NotificationFeedItem {
  id: string;
  category: NotificationFeedCategory;
  categoryLabel: string;
  categoryLabelBn: string;
  message: string;
  messageBn: string;
  timestamp: string;
  timestampBn: string;
  isRead: boolean;
  actionLabel: string;
  actionLabelBn: string;
  actionHref: string;
}

/** @deprecated Prefer `NotificationFeedItem`. */
export type NotificationsListItem = NotificationFeedItem;

export interface NotificationsListViewProps {
  notifications: NotificationFeedItem[];
  heading: string;
  subtitle: string;
  markAllAsReadLabel: string;
  allMarkedReadToast: string;
  emptyTitle: string;
  emptyDescription: string;
  deleteNotificationLabel: string;
  deletedToast: string;
  unreadLabel: string;
  className?: string;
}

const ITEMS_PER_PAGE = 6;
const SCROLL_TOP_ID = "notifications-feed-top";

function renderCategoryIcon(category: NotificationFeedCategory): ReactNode {
  const iconClass = "size-4 sm:size-4.5";
  switch (category) {
    case "live_classes":
    case "class":
      return <Video className={iconClass} />;
    case "recorded_videos":
      return <PlayCircle className={iconClass} />;
    case "resources":
      return <FileText className={iconClass} />;
    case "tests_exams":
    case "assessment":
      return <Bell className={iconClass} />;
    case "community":
      return <Users className={iconClass} />;
    case "enrollment":
      return <UserPlus className={iconClass} />;
    case "payout":
      return <HandCoins className={iconClass} />;
    case "support":
    case "system":
    default:
      return <Bell className={iconClass} />;
  }
}

/**
 * Shared notifications feed (student feature set for every role) —
 * category icon + pill, message, unread dot, CTA link, delete, Mark all as read,
 * toast, empty state, and common Pagination (6/page).
 * LAYOUT: Header → list card → Pagination.
 */
export function NotificationsListView({
  notifications: initialNotifications,
  heading,
  subtitle,
  markAllAsReadLabel,
  allMarkedReadToast,
  emptyTitle,
  emptyDescription,
  deleteNotificationLabel,
  deletedToast,
  unreadLabel,
  className,
}: NotificationsListViewProps) {
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [notifications, setNotifications] =
    useState<NotificationFeedItem[]>(initialNotifications);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(notifications.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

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
    window.setTimeout(() => setToastMessage(null), 3000);
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
    showToast(allMarkedReadToast);
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    );
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => {
      const next = prev.filter((item) => item.id !== id);
      const nextPages = Math.max(1, Math.ceil(next.length / ITEMS_PER_PAGE));
      setCurrentPage((page) => Math.min(page, nextPages));
      return next;
    });
    showToast(deletedToast);
  };

  return (
    <div
      id={SCROLL_TOP_ID}
      className={cn(
        "relative flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      {toastMessage ? (
        <div className="animate-in fade-in slide-in-from-bottom-2 fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:text-sm">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {heading}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {subtitle}
          </p>
        </div>

        {notifications.length > 0 && hasUnread ? (
          <button
            type="button"
            onClick={handleMarkAllAsRead}
            className="font-plus-jakarta-sans inline-flex h-[38px] cursor-pointer items-center gap-1.5 self-end rounded-[10px] bg-white px-3.5 py-1.5 text-xs font-bold text-neutral-800 shadow-2xs outline outline-1 -outline-offset-1 outline-[#E8E6E2] transition-colors hover:bg-neutral-50 hover:outline-neutral-300 sm:self-center"
          >
            <Check className="size-3.5 text-neutral-700 sm:size-4" />
            <span>{markAllAsReadLabel}</span>
          </button>
        ) : null}
      </div>

      <div className="flex flex-col rounded-[20px] bg-white p-4 shadow-2xs outline outline-1 -outline-offset-1 outline-[#E8E6E2] sm:rounded-[24px] sm:p-6">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-[#FFF4ED] text-[#FD640F]">
              <BellOff className="size-7" />
            </div>
            <h3 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
              {emptyTitle}
            </h3>
            <p className="font-plus-jakarta-sans mt-1 max-w-md text-xs text-neutral-500 sm:text-sm">
              {emptyDescription}
            </p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-[#E8E6E2]/80">
            {paginatedNotifications.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 py-4 transition-colors first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4ED] text-[#FD640F]">
                    {renderCategoryIcon(item.category)}
                  </div>

                  <div className="flex min-w-0 flex-col gap-0.5">
                    <div className="flex items-center">
                      <span className="font-plus-jakarta-sans inline-flex items-center rounded-md bg-[#F4F4F5] px-2 py-0.5 text-[9px] font-extrabold tracking-[0.4px] text-[#666666] uppercase">
                        {isBangla ? item.categoryLabelBn : item.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-manrope text-xs leading-snug font-medium text-[#121212] sm:text-[13px]">
                        {isBangla ? item.messageBn : item.message}
                      </span>
                      {!item.isRead ? (
                        <span
                          className="size-1.5 shrink-0 rounded-full bg-[#FD640F] sm:size-2"
                          title={unreadLabel}
                          aria-label={unreadLabel}
                        />
                      ) : null}
                    </div>

                    <span className="font-plus-jakarta-sans text-[10px] font-normal text-[#999999] sm:text-xs">
                      {isBangla ? item.timestampBn : item.timestamp}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:gap-3 sm:self-center">
                  <Link
                    href={item.actionHref}
                    onClick={() => handleMarkAsRead(item.id)}
                    className="font-plus-jakarta-sans inline-flex h-[34px] cursor-pointer items-center justify-center rounded-[8px] bg-white px-3.5 text-xs font-bold text-[#222222] shadow-2xs outline outline-1 -outline-offset-1 outline-[#E8E6E2] transition-colors hover:bg-neutral-50 hover:outline-neutral-300 sm:h-[36px] sm:px-4"
                  >
                    {isBangla ? item.actionLabelBn : item.actionLabel}
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="flex size-[34px] cursor-pointer items-center justify-center rounded-[8px] bg-white text-neutral-400 outline outline-1 -outline-offset-1 outline-[#E8E6E2] transition-colors hover:bg-red-50/50 hover:text-red-500 hover:outline-red-200 sm:size-[36px]"
                    aria-label={deleteNotificationLabel}
                    title={deleteNotificationLabel}
                  >
                    <Trash2 className="size-3.5 sm:size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {notifications.length > 0 && totalPages > 1 ? (
        <div className="mt-2 flex w-full justify-center pt-2 sm:mt-4 sm:pt-2">
          <Pagination
            page={safeCurrentPage}
            totalPages={totalPages}
            scrollToId={SCROLL_TOP_ID}
            onPageChange={setCurrentPage}
          />
        </div>
      ) : null}
    </div>
  );
}
